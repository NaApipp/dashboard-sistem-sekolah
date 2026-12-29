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
            <a href="../sims-dashboard-operator/SimsDashboardOperator.html" aria-current="page" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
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

    <!-- Main Content Area -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Sticky Topbar -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu navigasi" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary min-w-0">
              <a href="../sims-dashboard-operator/SimsDashboardOperator.html" class="hover:text-primary transition-colors">SIMS</a>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Dashboard Admin Sekolah / TU</span>
            </nav>
          </div>
          <div class="flex items-center gap-gutter-sm shrink-0">
            <div class="hidden sm:flex items-center gap-1.5 px-gutter-sm py-1.5 rounded-md bg-surface-subtle border border-border">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true"></i>
              <select aria-label="Tahun Ajaran Aktif" class="bg-transparent border-0 p-0 pr-5 font-label text-label-sm text-text-primary focus:ring-0 cursor-pointer">
                <option selected>TA 2026/2027 • Ganjil</option>
                <option>TA 2025/2026 • Genap</option>
              </select>
            </div>
            <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 transition-colors duration-state-change">
              <i data-lucide="plus" class="w-3.5 h-3.5" aria-hidden="true"></i>
              <span class="hidden sm:inline">Buat Pengumuman</span>
            </a>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- VIEW 1: DASHBOARD ADMIN SEKOLAH / TU -->
        <div id="view-dashboard" class="admin-panel flex flex-col gap-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div class="flex flex-col gap-1">
              <h1 class="font-headline text-headline-lg-mobile md:text-headline-md text-text-primary" data-design-text-token="headline-md">Dashboard Terpadu Admin Sekolah / TU</h1>
              <p class="font-body text-body-md text-text-secondary">Pusat kendali data induk, operasional tata usaha, pembelajaran, dan komunikasi sekolah.</p>
            </div>
            <!-- State Demo Switcher -->
            <div class="inline-flex items-center gap-1 p-1 rounded-md bg-surface-subtle border border-border self-start">
              <span class="px-2 font-label text-label-sm text-on-surface-subtle">State:</span>
              <button type="button" data-state="normal" class="state-btn px-2.5 py-1 rounded-sm bg-surface text-text-primary shadow-sm font-label text-label-sm cursor-pointer">Normal</button>
              <button type="button" data-state="loading" class="state-btn px-2.5 py-1 rounded-sm text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Loading</button>
              <button type="button" data-state="empty" class="state-btn px-2.5 py-1 rounded-sm text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Empty</button>
              <button type="button" data-state="error" class="state-btn px-2.5 py-1 rounded-sm text-on-surface-subtle hover:text-text-primary font-label text-label-sm cursor-pointer">Error</button>
            </div>
          </div>

          <!-- State: Loading -->
          <div id="state-loading" hidden class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
            <div class="bg-surface border border-border rounded-xl p-gutter-lg h-32 animate-pulse flex flex-col justify-between">
              <div class="w-24 h-3 bg-surface-subtle rounded"></div>
              <div class="w-16 h-7 bg-surface-subtle rounded"></div>
              <div class="w-32 h-3 bg-surface-subtle rounded"></div>
            </div>
            <div class="bg-surface border border-border rounded-xl p-gutter-lg h-32 animate-pulse flex flex-col justify-between">
              <div class="w-24 h-3 bg-surface-subtle rounded"></div>
              <div class="w-16 h-7 bg-surface-subtle rounded"></div>
              <div class="w-32 h-3 bg-surface-subtle rounded"></div>
            </div>
            <div class="bg-surface border border-border rounded-xl p-gutter-lg h-32 animate-pulse flex flex-col justify-between">
              <div class="w-24 h-3 bg-surface-subtle rounded"></div>
              <div class="w-16 h-7 bg-surface-subtle rounded"></div>
              <div class="w-32 h-3 bg-surface-subtle rounded"></div>
            </div>
            <div class="bg-surface border border-border rounded-xl p-gutter-lg h-32 animate-pulse flex flex-col justify-between">
              <div class="w-24 h-3 bg-surface-subtle rounded"></div>
              <div class="w-16 h-7 bg-surface-subtle rounded"></div>
              <div class="w-32 h-3 bg-surface-subtle rounded"></div>
            </div>
          </div>

          <!-- State: Error -->
          <div id="state-error" hidden class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-error/10 text-error flex items-center justify-center shrink-0">
                <i data-lucide="alert-triangle" class="w-5 h-5"></i>
              </div>
              <div class="flex flex-col gap-1">
                <h2 class="font-headline text-title-md text-text-primary">Gagal Memuat Ringkasan Operasional</h2>
                <p class="font-body text-body-sm text-text-secondary">Koneksi ke server sinkronisasi Dapodik &amp; absensi sekolah terputus sementara. Silakan muat ulang.</p>
              </div>
            </div>
            <button type="button" data-state="normal" class="state-btn px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer shrink-0">Muat Ulang Data</button>
          </div>

          <!-- State: Empty -->
          <div id="state-empty" hidden class="bg-surface border border-border rounded-xl p-gutter-xl text-center flex flex-col items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-surface-subtle text-on-surface-subtle flex items-center justify-center">
              <i data-lucide="inbox" class="w-6 h-6"></i>
            </div>
            <h2 class="font-headline text-title-lg text-text-primary">Belum Ada Antrean Tugas TU Hari Ini</h2>
            <p class="font-body text-body-sm text-text-secondary max-w-md">Semua data siswa, jadwal mengajar, dan pengumuman terjadwal telah diproses untuk semester berjalan.</p>
            <button type="button" data-state="normal" class="state-btn px-4 py-2 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-md cursor-pointer">Kembali ke Tampilan Normal</button>
          </div>

          <!-- State: Normal -->
          <div id="state-normal" class="flex flex-col gap-gutter-lg">
            <!-- 4 KPI Cards -->
            <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
              <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div class="flex items-center justify-between">
                  <span class="font-label text-label-md text-text-secondary">Total Siswa Aktif</span>
                  <span class="w-9 h-9 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center"><i data-lucide="users" class="w-4 h-4"></i></span>
                </div>
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-headline text-headline-lg text-text-primary tabular-nums">1.428</span>
                  <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">42 Rombel</span>
                </div>
                <span class="font-body text-body-sm text-text-secondary">3 mutasi masuk menunggu verifikasi TU</span>
              </article>

              <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div class="flex items-center justify-between">
                  <span class="font-label text-label-md text-text-secondary">Guru &amp; Tenaga TU</span>
                  <span class="w-9 h-9 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center"><i data-lucide="graduation-cap" class="w-4 h-4"></i></span>
                </div>
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-headline text-headline-lg text-text-primary tabular-nums">94</span>
                  <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">42 Wali Kelas</span>
                </div>
                <span class="font-body text-body-sm text-text-secondary">78 Guru Mapel • 16 Staf Tata Usaha</span>
              </article>

              <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div class="flex items-center justify-between">
                  <span class="font-label text-label-md text-text-secondary">Kehadiran Hari Ini</span>
                  <span class="w-9 h-9 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center"><i data-lucide="calendar-check" class="w-4 h-4"></i></span>
                </div>
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-headline text-headline-lg text-text-primary tabular-nums">96,4%</span>
                  <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">+0,8%</span>
                </div>
                <span class="font-body text-body-sm text-text-secondary">39 dari 42 kelas telah direkap</span>
              </article>

              <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div class="flex items-center justify-between">
                  <span class="font-label text-label-md text-text-secondary">Pengumuman Terpusat</span>
                  <span class="w-9 h-9 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center"><i data-lucide="megaphone" class="w-4 h-4"></i></span>
                </div>
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-headline text-headline-lg text-text-primary tabular-nums">6</span>
                  <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">2 Terjadwal</span>
                </div>
                <span class="font-body text-body-sm text-text-secondary">Rata-rata tingkat baca siswa 91,2%</span>
              </article>
            </section>

            <!-- Operational Queue + Quick Access -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
              <!-- Antrean Tugas Operasional Admin Sekolah / TU -->
              <section class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <h2 class="font-headline text-title-lg text-text-primary">Antrean Tugas Operasional &amp; Administrasi</h2>
                    <p class="font-body text-body-sm text-text-secondary">Prioritas pekerjaan tata usaha dan administrasi akademik hari ini.</p>
                  </div>
                  <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">4 Prioritas</span>
                </div>

                <div class="divide-y divide-border">
                  <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <span class="w-8 h-8 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0"><i data-lucide="user-plus" class="w-4 h-4"></i></span>
                      <div>
                        <p class="font-label text-label-md text-text-primary">Verifikasi Berkas Mutasi Masuk (3 Siswa Baru)</p>
                        <p class="font-body text-body-sm text-text-secondary">Kelas X IPA 2 &amp; XI IPS 1 • Batas verifikasi hari ini pukul 15:00</p>
                      </div>
                    </div>
                    <a href="../sims-superadmin-siswa/SimsSuperadminSiswa.html" class="px-3 py-1.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0 text-center">Proses Siswa</a>
                  </div>

                  <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <span class="w-8 h-8 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0"><i data-lucide="calendar-days" class="w-4 h-4"></i></span>
                      <div>
                        <p class="font-label text-label-md text-text-primary">Publikasi Revisi Jadwal Lab Komputer (Semester Ganjil)</p>
                        <p class="font-body text-body-sm text-text-secondary">Status: Dalam Peninjauan • 0 bentrok terdeteksi</p>
                      </div>
                    </div>
                    <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" class="px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm shrink-0 text-center">Buka Jadwal</a>
                  </div>

                  <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <span class="w-8 h-8 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0"><i data-lucide="megaphone" class="w-4 h-4"></i></span>
                      <div>
                        <p class="font-label text-label-md text-text-primary">Kirim Pengingat Pengumpulan Rapor ke Wali Kelas</p>
                        <p class="font-body text-body-sm text-text-secondary">3 dari 42 wali kelas belum menuntaskan catatan rapor</p>
                      </div>
                    </div>
                    <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html" class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shrink-0 text-center">Kirim Pengumuman</a>
                  </div>

                  <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <span class="w-8 h-8 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center shrink-0"><i data-lucide="award" class="w-4 h-4"></i></span>
                      <div>
                        <p class="font-label text-label-md text-text-primary">Finalisasi Leger Nilai Kelas XII IPA &amp; IPS</p>
                        <p class="font-body text-body-sm text-text-secondary">Progres input guru 97,6% • Siap cetak leger</p>
                      </div>
                    </div>
                    <button type="button" data-view="rapor" class="admin-nav-trigger px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm shrink-0 cursor-pointer">Lihat Leger</button>
                  </div>
                </div>
              </section>

              <!-- Pengumuman Terjadwal & Akses Cepat -->
              <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div class="flex items-center justify-between">
                  <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terbaru</h2>
                  <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html" class="font-label text-label-sm text-primary hover:underline">Kelola Semua</a>
                </div>
                <div class="flex flex-col gap-3">
                  <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
                      <span class="font-mono text-mono-sm text-on-surface-subtle">Semua Kelas</span>
                    </div>
                    <p class="font-label text-label-md text-text-primary">Jadwal Pembagian Rapor Semester Ganjil 2026/2027</p>
                    <p class="font-body text-body-sm text-on-surface-subtle">Dibaca oleh 1.304 / 1.428 siswa (91%)</p>
                  </article>
                  <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
                      <span class="font-mono text-mono-sm text-on-surface-subtle">24 Des • 07:00</span>
                    </div>
                    <p class="font-label text-label-md text-text-primary">Informasi Libur Akhir Semester &amp; Daftar Ulang</p>
                    <p class="font-body text-body-sm text-on-surface-subtle">Target: Seluruh Siswa &amp; Guru</p>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </div>

        <!-- VIEW 2: ABSENSI SEKOLAH -->
        <div id="view-absensi" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Rekapitulasi Absensi Sekolah</h1>
              <p class="font-body text-body-md text-text-secondary">Pantau kehadiran harian siswa per rombel dan ekspor laporan bulanan.</p>
            </div>
            <button type="button" data-toast-msg="Rekap absensi harian berhasil diekspor (CSV)" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer self-start">Ekspor Rekap Harian</button>
          </div>
          <div class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                    <th class="py-3 px-4">Kelas / Rombel</th>
                    <th class="py-3 px-4">Wali Kelas</th>
                    <th class="py-3 px-4 tabular-nums">Hadir</th>
                    <th class="py-3 px-4 tabular-nums">Izin / Sakit</th>
                    <th class="py-3 px-4 tabular-nums">Alpa</th>
                    <th class="py-3 px-4">Status Input</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border font-body text-body-sm">
                  <tr>
                    <td class="py-3 px-4 font-medium text-text-primary">X IPA 1</td>
                    <td class="py-3 px-4 text-text-secondary">Budi Santoso, S.Pd</td>
                    <td class="py-3 px-4 tabular-nums text-success font-medium">35 / 36</td>
                    <td class="py-3 px-4 tabular-nums">1</td>
                    <td class="py-3 px-4 tabular-nums">0</td>
                    <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Lengkap</span></td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-medium text-text-primary">XI IPA 2</td>
                    <td class="py-3 px-4 text-text-secondary">Ratna Dewi, S.Pd</td>
                    <td class="py-3 px-4 tabular-nums text-success font-medium">33 / 34</td>
                    <td class="py-3 px-4 tabular-nums">1</td>
                    <td class="py-3 px-4 tabular-nums">0</td>
                    <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Lengkap</span></td>
                  </tr>
                  <tr>
                    <td class="py-3 px-4 font-medium text-text-primary">XII IPS 1</td>
                    <td class="py-3 px-4 text-text-secondary">Hendra Wijaya, M.Pd</td>
                    <td class="py-3 px-4 tabular-nums text-text-secondary">—</td>
                    <td class="py-3 px-4 tabular-nums">—</td>
                    <td class="py-3 px-4 tabular-nums">—</td>
                    <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Menunggu Jam 3</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- VIEW 3: PENILAIAN -->
        <div id="view-penilaian" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Monitoring Penilaian Akademik</h1>
              <p class="font-body text-body-md text-text-secondary">Status kelengkapan input nilai UH, UTS, dan UAS seluruh guru mata pelajaran.</p>
            </div>
            <button type="button" data-toast-msg="Pengingat pengisian nilai dikirim ke 4 guru" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer self-start">Kirim Pengingat Guru</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-2">
              <span class="font-label text-label-sm text-text-secondary">Matematika Wajib</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">96% Selesai</span>
              <div class="w-full h-2 rounded-full bg-surface-subtle overflow-hidden"><div class="h-full bg-success w-11/12 rounded-full"></div></div>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-2">
              <span class="font-label text-label-sm text-text-secondary">Bahasa Indonesia</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">100% Selesai</span>
              <div class="w-full h-2 rounded-full bg-surface-subtle overflow-hidden"><div class="h-full bg-success w-full rounded-full"></div></div>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-2">
              <span class="font-label text-label-sm text-text-secondary">Fisika Peminatan</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">78% Selesai</span>
              <div class="w-full h-2 rounded-full bg-surface-subtle overflow-hidden"><div class="h-full bg-warning w-3/4 rounded-full"></div></div>
            </article>
          </div>
        </div>

        <!-- VIEW 4: RAPOR & LEGER -->
        <div id="view-rapor" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Rapor Digital &amp; Leger Nilai</h1>
              <p class="font-body text-body-md text-text-secondary">Kunci nilai semester, verifikasi leger kelas, dan terbitkan rapor digital siswa.</p>
            </div>
            <button type="button" data-confirm-title="Terbitkan Rapor Digital XI IPA 2?" data-confirm-desc="Siswa dan wali murid akan langsung dapat mengakses rapor Semester Ganjil 2026/2027." class="confirm-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer self-start">Terbitkan Rapor</button>
          </div>
          <div class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="font-headline text-title-md text-text-primary">Ringkasan Kesiapan Rapor Per Jenjang</span>
              <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">TA 2026/2027 Ganjil</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <div class="p-4 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                <span class="font-label text-label-md text-text-primary">Kelas X (14 Rombel)</span>
                <span class="font-body text-body-sm text-on-surface-subtle">14/14 Leger Terverifikasi • Siap Cetak</span>
              </div>
              <div class="p-4 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                <span class="font-label text-label-md text-text-primary">Kelas XI (14 Rombel)</span>
                <span class="font-body text-body-sm text-on-surface-subtle">12/14 Terverifikasi • 2 Menunggu Catatan Wali</span>
              </div>
              <div class="p-4 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                <span class="font-label text-label-md text-text-primary">Kelas XII (14 Rombel)</span>
                <span class="font-body text-body-sm text-on-surface-subtle">13/14 Terverifikasi • 1 Menunggu Fisika</span>
              </div>
            </div>
          </div>
        </div>

        <!-- VIEW 5: LAPORAN -->
        <div id="view-laporan" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Pusat Laporan Sekolah</h1>
            <p class="font-body text-body-md text-text-secondary">Unduh laporan resmi Dapodik, rekap kehadiran bulanan, dan statistik nilai akademik.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex items-center justify-between gap-4">
              <div>
                <h2 class="font-headline text-title-md text-text-primary">Laporan Kehadiran Siswa (Desember 2026)</h2>
                <p class="font-body text-body-sm text-text-secondary">Format PDF &amp; Excel • 42 Rombel</p>
              </div>
              <button type="button" data-toast-msg="Mengunduh Laporan Kehadiran Desember 2026" class="toast-trigger px-3 py-2 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm cursor-pointer shrink-0">Unduh</button>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex items-center justify-between gap-4">
              <div>
                <h2 class="font-headline text-title-md text-text-primary">Leger Akademik Semester Ganjil</h2>
                <p class="font-body text-body-sm text-text-secondary">Rekap rata-rata per mata pelajaran &amp; kelas</p>
              </div>
              <button type="button" data-toast-msg="Mengunduh Leger Akademik Semester Ganjil" class="toast-trigger px-3 py-2 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm cursor-pointer shrink-0">Unduh</button>
            </article>
          </div>
        </div>

        <!-- VIEW 6: PENGGUNA & AKSES -->
        <div id="view-pengguna" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Pengguna &amp; Hak Akses Sekolah</h1>
              <p class="font-body text-body-md text-text-secondary">Kelola akun Admin Sekolah/TU, Kepala Sekolah, Guru, Wali Kelas, dan Siswa.</p>
            </div>
            <button type="button" data-toast-msg="Form tambah akun pengguna dibuka" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer self-start">+ Tambah Pengguna</button>
          </div>
          <div class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">Nama Pengguna</th>
                  <th class="py-3 px-4">Peran</th>
                  <th class="py-3 px-4">Hak Pengumuman</th>
                  <th class="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr>
                  <td class="py-3 px-4 font-medium text-text-primary">Rina Wulandari, S.Kom</td>
                  <td class="py-3 px-4">Admin Sekolah / TU</td>
                  <td class="py-3 px-4 text-text-secondary">Semua Kelas &amp; Umum Sekolah</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-medium text-text-primary">Ratna Dewi, S.Pd</td>
                  <td class="py-3 px-4">Guru &amp; Wali Kelas XI IPA 2</td>
                  <td class="py-3 px-4 text-text-secondary">Kelas Diajar &amp; Perwalian XI IPA 2</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                </tr>
                <tr>
                  <td class="py-3 px-4 font-medium text-text-primary">Dr. Surya Pratama, M.Pd</td>
                  <td class="py-3 px-4">Kepala Sekolah</td>
                  <td class="py-3 px-4 text-text-secondary">Monitoring Baca Saja</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Aktif</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- VIEW 7: PENGATURAN SEKOLAH -->
        <div id="view-pengaturan" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Pengaturan Profil Sekolah</h1>
            <p class="font-body text-body-md text-text-secondary">Identitas resmi sekolah untuk kop rapor, jadwal publik, dan pengumuman resmi.</p>
          </div>
          <form class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Nama Sekolah</span>
              <input type="text" value="SMA Negeri 1 Nusantara" class="rounded-md border-border font-body text-body-sm">
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">NPSN</span>
              <input type="text" value="20109482" class="rounded-md border-border font-mono text-mono-sm">
            </label>
            <label class="flex flex-col gap-1.5 md:col-span-2">
              <span class="font-label text-label-sm text-text-primary">Alamat Lengkap</span>
              <input type="text" value="Jl. Merdeka Pendidikan No. 45, Jakarta Pusat 10110" class="rounded-md border-border font-body text-body-sm">
            </label>
            <div class="md:col-span-2 flex justify-end">
              <button type="button" data-toast-msg="Pengaturan sekolah berhasil disimpan" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan Perubahan</button>
            </div>
          </form>
        </div>

        <!-- VIEW 8: BANTUAN & VIEW 9: PROFIL SAYA -->
        <div id="view-bantuan" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Pusat Bantuan Admin Sekolah / TU</h1>
            <p class="font-body text-body-md text-text-secondary">Panduan cepat penggunaan modul terpadu SIMS dan kontak dukungan teknis.</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <h2 class="font-headline text-title-md text-text-primary">Panduan Populer</h2>
            <ul class="list-disc pl-5 font-body text-body-sm text-text-secondary flex flex-col gap-2">
              <li>Cara mengirim pengumuman ke semua kelas atau kelas tertentu</li>
              <li>Prosedur impor massal data siswa &amp; sinkronisasi rombel</li>
              <li>Penanganan deteksi bentrok jadwal pelajaran otomatis</li>
            </ul>
          </div>
        </div>

        <div id="view-profil" hidden class="admin-panel flex flex-col gap-gutter-lg">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Profil Saya</h1>
            <p class="font-body text-body-md text-text-secondary">Informasi akun Admin Sekolah / TU yang sedang aktif.</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-gutter-md">
            <span class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0">RW</span>
            <div class="flex flex-col gap-1">
              <h2 class="font-headline text-title-lg text-text-primary">Rina Wulandari, S.Kom</h2>
              <p class="font-body text-body-sm text-text-secondary">NIP. 19890412 201503 2 004 • Admin Sekolah / Kepala Tata Usaha</p>
              <span class="self-start px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Akses Penuh Operasional Sekolah</span>
            </div>
          </div>
        </div>

      </main>
    </div>
  </div>

  <!-- Confirmation Dialog -->
  <div id="confirm-modal" hidden class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0">
          <i data-lucide="help-circle" class="w-5 h-5"></i>
        </div>
        <div class="flex flex-col gap-1">
          <h3 id="confirm-title" class="font-headline text-title-md text-text-primary">Konfirmasi Tindakan</h3>
          <p id="confirm-desc" class="font-body text-body-sm text-text-secondary">Apakah Anda yakin ingin melanjutkan?</p>
        </div>
      </div>
      <div class="flex items-center justify-end gap-2">
        <button id="confirm-cancel" type="button" class="px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">Batal</button>
        <button id="confirm-ok" type="button" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Ya, Lanjutkan</button>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div id="toast-banner" hidden class="fixed bottom-5 right-5 z-50 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5 font-label text-label-sm">
    <i data-lucide="check-circle-2" class="w-4 h-4 text-accent shrink-0"></i>
    <span id="toast-message">Berhasil disimpan</span>
  </div>

  <script>
    lucide.createIcons();

    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => {
      sidebar.classList.remove('-translate-x-full');
      backdrop.hidden = false;
    });
    const closeSidebar = () => {
      sidebar.classList.add('-translate-x-full');
      backdrop.hidden = true;
    };
    document.getElementById('close-mobile-sidebar')?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);

    const viewTitles = {
      dashboard: 'Dashboard Admin Sekolah / TU',
      absensi: 'Absensi Sekolah',
      penilaian: 'Monitoring Penilaian',
      rapor: 'Rapor & Leger Nilai',
      laporan: 'Pusat Laporan',
      pengguna: 'Pengguna & Akses',
      pengaturan: 'Pengaturan Sekolah',
      bantuan: 'Bantuan',
      profil: 'Profil Saya'
    };

    function switchView(viewId) {
      document.querySelectorAll('.admin-panel').forEach(el => {
        el.hidden = el.id !== `view-${viewId}`;
      });
      document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        const active = btn.dataset.view === viewId;
        btn.classList.toggle('bg-primary', active);
        btn.classList.toggle('text-on-primary', active);
        btn.classList.toggle('text-border-strong', !active);
      });
      const bc = document.getElementById('topbar-breadcrumb');
      if (bc && viewTitles[viewId]) bc.textContent = viewTitles[viewId];
      closeSidebar();
    }

    document.querySelectorAll('.admin-nav-btn, .admin-nav-trigger').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // State switcher
    document.querySelectorAll('.state-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.state;
        ['normal', 'loading', 'empty', 'error'].forEach(s => {
          const el = document.getElementById(`state-${s}`);
          if (el) el.hidden = s !== target;
        });
        document.querySelectorAll('.state-btn').forEach(b => {
          const active = b.dataset.state === target;
          b.classList.toggle('bg-surface', active);
          b.classList.toggle('text-text-primary', active);
          b.classList.toggle('shadow-sm', active);
          b.classList.toggle('text-on-surface-subtle', !active);
        });
      });
    });

    // Toast
    const toastEl = document.getElementById('toast-banner');
    const toastMsg = document.getElementById('toast-message');
    let toastTimer;
    function showToast(msg) {
      toastMsg.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3000);
    }
    document.querySelectorAll('.toast-trigger').forEach(btn => {
      btn.addEventListener('click', () => showToast(btn.dataset.toastMsg));
    });

    // Confirm modal
    const confirmModal = document.getElementById('confirm-modal');
    document.querySelectorAll('.confirm-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('confirm-title').textContent = btn.dataset.confirmTitle || 'Konfirmasi';
        document.getElementById('confirm-desc').textContent = btn.dataset.confirmDesc || 'Lanjutkan tindakan ini?';
        confirmModal.hidden = false;
      });
    });
    document.getElementById('confirm-cancel')?.addEventListener('click', () => { confirmModal.hidden = true; });
    document.getElementById('confirm-ok')?.addEventListener('click', () => {
      confirmModal.hidden = true;
      showToast('Tindakan berhasil dikonfirmasi');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_dashboard_admin_sekolah_tu
</script>
