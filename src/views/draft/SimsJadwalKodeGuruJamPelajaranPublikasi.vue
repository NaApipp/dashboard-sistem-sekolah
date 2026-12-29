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
            <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary transition-colors duration-state-change">
              <i data-lucide="calendar-days" class="w-4 h-4 shrink-0" aria-hidden="true"></i>
              <span class="font-label text-label-md" data-design-text-token="label-md">Jadwal Pelajaran</span>
            </a>
            <a href="../sims-jadwal-konfigurasi/SimsJadwalKonfigurasi.html" aria-current="page" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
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
              <span class="truncate">Pembelajaran</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Pengaturan Jam Pelajaran</span>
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
        <!-- Section Switcher -->
        <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1 self-start">
          <button type="button" data-cfg="kode-guru" class="cfg-tab px-3 py-1.5 rounded-md bg-surface text-text-primary shadow-sm font-label text-label-sm cursor-pointer">Kode &amp; Tugas Guru</button>
          <button type="button" data-cfg="jam-pelajaran" class="cfg-tab px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Jam Pelajaran &amp; Istirahat</button>
          <button type="button" data-cfg="konflik" class="cfg-tab px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Manajemen Konflik (2)</button>
          <button type="button" data-cfg="publikasi" class="cfg-tab px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Alur Publikasi Jadwal</button>
        </div>

        <!-- TAB 1: TEACHER CODE & ASSIGNMENT MANAGEMENT -->
        <section id="cfg-kode-guru" class="cfg-panel flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div><h2 class="font-headline text-title-lg text-text-primary">Sistem Kode Guru &amp; Penugasan Mengajar</h2><p class="font-body text-body-sm text-text-secondary">Kode guru tampil otomatis di seluruh grid jadwal dan portal publik.</p></div>
            <button type="button" data-toast-msg="Kode guru baru digenerate otomatis (GR006)" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Generate Kode Otomatis</button>
          </div>
          <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
            <table class="w-full text-left border-collapse">
              <thead><tr class="bg-surface-subtle border-b border-border"><th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kode</th><th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Guru</th><th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran Diampu</th><th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Ketersediaan</th><th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th></tr></thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr><td class="px-4 py-3 font-mono font-medium text-primary">GR001</td><td class="px-4 py-3 font-medium">Ahmad Fauzi, S.Pd.</td><td class="px-4 py-3">Bahasa Indonesia</td><td class="px-4 py-3">Senin – Sabtu</td><td class="px-4 py-3 text-right"><button type="button" data-toast-msg="Edit kode GR001" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Ubah Kode</button></td></tr>
                <tr><td class="px-4 py-3 font-mono font-medium text-primary">GR002</td><td class="px-4 py-3 font-medium">Siti Aminah, S.Pd.</td><td class="px-4 py-3">Fisika Terapan</td><td class="px-4 py-3">Senin – Jumat</td><td class="px-4 py-3 text-right"><button type="button" data-toast-msg="Edit kode GR002" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Ubah Kode</button></td></tr>
                <tr><td class="px-4 py-3 font-mono font-medium text-primary">GR003</td><td class="px-4 py-3 font-medium">Budi Santoso, S.Pd.</td><td class="px-4 py-3">Kimia</td><td class="px-4 py-3">Senin – Sabtu</td><td class="px-4 py-3 text-right"><button type="button" data-toast-msg="Edit kode GR003" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Ubah Kode</button></td></tr>
                <tr><td class="px-4 py-3 font-mono font-medium text-primary">GR004</td><td class="px-4 py-3 font-medium">Ratna Dewi, S.Pd.</td><td class="px-4 py-3">Matematika Wajib &amp; Peminatan</td><td class="px-4 py-3">Senin – Jumat</td><td class="px-4 py-3 text-right"><button type="button" data-toast-msg="Edit kode GR004" class="toast-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Ubah Kode</button></td></tr>
              </tbody>
            </table>
          </article>
        </section>

        <!-- TAB 2: LESSON PERIOD CONFIGURATION -->
        <section id="cfg-jam-pelajaran" hidden class="cfg-panel flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div><h2 class="font-headline text-title-lg text-text-primary">Konfigurasi Jam Pelajaran &amp; Istirahat</h2><p class="font-body text-body-sm text-text-secondary">Atur durasi per jam pelajaran, jam istirahat, hari aktif (Senin–Sabtu), dan jadwal khusus hari Jumat.</p></div>
            <button type="button" data-toast-msg="Pengaturan jam pelajaran disimpan" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Simpan Konfigurasi</button>
          </div>
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-border font-body text-body-sm">
              <div class="p-3 rounded-lg bg-surface-subtle"><span class="font-label text-label-sm text-on-surface-subtle">Jam ke-1</span><p class="font-mono text-text-primary mt-1">07:00 – 07:45</p></div>
              <div class="p-3 rounded-lg bg-surface-subtle"><span class="font-label text-label-sm text-on-surface-subtle">Jam ke-2</span><p class="font-mono text-text-primary mt-1">07:45 – 08:30</p></div>
              <div class="p-3 rounded-lg bg-warning-soft"><span class="font-label text-label-sm text-on-warning-soft">Istirahat Pagi</span><p class="font-mono text-on-warning-soft mt-1">08:30 – 09:00</p></div>
              <div class="p-3 rounded-lg bg-surface-subtle"><span class="font-label text-label-sm text-on-surface-subtle">Jam ke-3</span><p class="font-mono text-text-primary mt-1">09:00 – 09:45</p></div>
              <div class="p-3 rounded-lg bg-surface-subtle"><span class="font-label text-label-sm text-on-surface-subtle">Jam ke-4</span><p class="font-mono text-text-primary mt-1">09:45 – 10:30</p></div>
              <div class="p-3 rounded-lg bg-accent-soft"><span class="font-label text-label-sm text-on-accent-soft">Jadwal Khusus Jumat</span><p class="font-mono text-on-accent-soft mt-1">07:00 – 11:15 (35 mnt/JP)</p></div>
            </div>
          </article>
        </section>

        <!-- TAB 3: SCHEDULING CONFLICT MANAGEMENT -->
        <section id="cfg-konflik" hidden class="cfg-panel flex flex-col gap-gutter-md">
          <h2 class="font-headline text-title-lg text-text-primary">Daftar Konflik &amp; Peringatan Penjadwalan</h2>
          <div class="flex flex-col gap-3">
            <article class="p-4 rounded-xl bg-surface border border-error flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div><span class="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm">Konflik Guru (Merah)</span><p class="font-medium text-text-primary mt-1">GR003 — Budi Santoso, S.Pd. bentrok antara XI IPA 2 dan X IPA 1 (Jumat, 07:00–07:45)</p></div>
              <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shrink-0">Perbaiki di Grid</a>
            </article>
            <article class="p-4 rounded-xl bg-surface border border-warning flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div><span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Peringatan Mapel (Kuning)</span><p class="font-medium text-text-primary mt-1">GR002 — Siti Aminah, S.Pd. ditugaskan mengajar Biologi di XI IPA 2 (Selasa, 09:00–09:45)</p></div>
              <a href="../sims-jadwal-workspace/SimsJadwalWorkspace.html" class="px-3 py-1.5 rounded-md border border-border font-label text-label-sm shrink-0">Tinjau</a>
            </article>
          </div>
        </section>

        <!-- TAB 4: SCHEDULE PUBLICATION WORKFLOW -->
        <section id="cfg-publikasi" hidden class="cfg-panel flex flex-col gap-gutter-md">
          <h2 class="font-headline text-title-lg text-text-primary">Alur Publikasi &amp; Persetujuan Jadwal</h2>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
            <div class="p-4 rounded-xl bg-surface border border-primary shadow-sm"><span class="font-label text-label-sm text-primary">1. Draft (Saat Ini)</span><p class="font-body text-body-sm text-text-secondary mt-1">TU menyusun dan memvalidasi konflik.</p></div>
            <div class="p-4 rounded-xl bg-surface border border-border"><span class="font-label text-label-sm text-text-secondary">2. Dalam Peninjauan</span><p class="font-body text-body-sm text-text-secondary mt-1">Menunggu persetujuan Wakasek/Kepsek.</p></div>
            <div class="p-4 rounded-xl bg-surface border border-border"><span class="font-label text-label-sm text-text-secondary">3. Dipublikasikan</span><p class="font-body text-body-sm text-text-secondary mt-1">Tampil di Portal Publik /jadwal-sekolah.</p></div>
            <div class="p-4 rounded-xl bg-surface border border-border"><span class="font-label text-label-sm text-text-secondary">4. Diarsipkan</span><p class="font-body text-body-sm text-text-secondary mt-1">Jadwal semester sebelumnya.</p></div>
          </div>
          <div class="p-4 rounded-xl bg-surface border border-border flex flex-wrap items-center justify-between gap-3">
            <div><p class="font-label text-label-md text-text-primary">Siap mempublikasikan jadwal TA 2026/2027?</p><p class="font-body text-body-sm text-text-secondary">Setiap perubahan setelah publikasi memerlukan publikasi ulang.</p></div>
            <div class="flex items-center gap-2">
              <button type="button" data-toast-msg="Jadwal diajukan untuk peninjauan Kepala Sekolah" class="toast-trigger px-4 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer">Ajukan Review</button>
              <button type="button" data-toast-msg="Jadwal resmi dipublikasikan ke /jadwal-sekolah" class="toast-trigger px-4 py-2 rounded-md bg-success text-on-primary font-label text-label-sm cursor-pointer">Publikasikan Sekarang</button>
            </div>
          </div>
        </section>
      </main>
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
    document.querySelectorAll('.cfg-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.cfg-tab').forEach(t => { t.classList.remove('bg-surface', 'text-text-primary', 'shadow-sm'); t.classList.add('text-on-surface-subtle'); });
        tab.classList.add('bg-surface', 'text-text-primary', 'shadow-sm'); tab.classList.remove('text-on-surface-subtle');
        document.querySelectorAll('.cfg-panel').forEach(p => { p.hidden = p.id !== `cfg-${tab.dataset.cfg}`; });
      });
    });
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => {
      const t = document.getElementById('toast'); document.getElementById('toast-text').textContent = b.dataset.toastMsg; t.hidden = false; setTimeout(() => { t.hidden = true; }, 2500);
    }));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_jadwal_kode_guru_jam_pelajaran_publikasi
</script>
