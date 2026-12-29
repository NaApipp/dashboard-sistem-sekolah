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
            <a href="../sims-pengumuman-terpusat/SimsPengumumanTerpusat.html" aria-current="page" class="flex items-center justify-between px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="megaphone" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Pengumuman</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft tabular-nums font-mono text-mono-sm">6</span>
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
      <!-- Topbar -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu navigasi" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary min-w-0">
              <a href="../sims-dashboard-operator/SimsDashboardOperator.html" class="hover:text-primary transition-colors">SIMS</a>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="truncate">Laporan &amp; Komunikasi</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true"></i>
              <span class="text-text-primary font-medium truncate">Pengumuman</span>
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

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- Module Sub-Tabs -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Sistem Pengumuman Terpusat</h1>
            <p id="role-permission-hint" class="font-body text-body-sm text-text-secondary">Hak akses Admin Sekolah / TU: Dapat mengirim ke semua kelas, kelas tertentu, atau pengumuman umum sekolah.</p>
          </div>
          <button type="button" data-tab="buat" class="ann-nav-trigger inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md shadow-sm cursor-pointer self-start">
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Buat Pengumuman</span>
          </button>
        </div>

        <!-- Tab Strip covering all 9 views -->
        <div class="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-subtle border border-border self-start">
          <button type="button" data-tab="daftar" class="ann-tab-btn px-3 py-1.5 rounded-md bg-surface text-text-primary shadow-sm font-label text-label-sm cursor-pointer">Daftar Pengumuman</button>
          <button type="button" data-tab="buat" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Buat / Edit</button>
          <button type="button" data-tab="detail" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Detail</button>
          <button type="button" data-tab="terjadwal" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Terjadwal (2)</button>
          <button type="button" data-tab="riwayat" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Riwayat</button>
          <button type="button" data-tab="arsip" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Arsip</button>
          <button type="button" data-tab="statistik" class="ann-tab-btn px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Statistik &amp; Dibaca</button>
        </div>

        <!-- TAB 1: DAFTAR PENGUMUMAN -->
        <section id="tab-daftar" class="ann-panel flex flex-col gap-gutter-md">
          <!-- Filters -->
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="flex flex-1 items-center gap-2">
              <div class="relative flex-1 max-w-sm">
                <i data-lucide="search" class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="ann-search" type="search" placeholder="Cari judul pengumuman..." class="w-full pl-9 pr-3 py-2 rounded-md border-border bg-background font-body text-body-sm">
              </div>
              <select aria-label="Filter status" class="rounded-md border-border bg-background font-body text-body-sm py-2">
                <option>Semua Status</option>
                <option>Terbit</option>
                <option>Terjadwal</option>
                <option>Draft</option>
                <option>Arsip</option>
              </select>
              <select aria-label="Filter pengirim" class="rounded-md border-border bg-background font-body text-body-sm py-2">
                <option>Semua Pengirim</option>
                <option>Admin Sekolah / TU</option>
                <option>Guru</option>
                <option>Wali Kelas</option>
              </select>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-list-state="normal" class="list-state-btn px-2.5 py-1 rounded-sm bg-primary-soft text-on-primary-soft font-label text-label-sm cursor-pointer">Normal</button>
              <button type="button" data-list-state="empty" class="list-state-btn px-2.5 py-1 rounded-sm bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">Empty</button>
            </div>
          </div>

          <div id="ann-list-empty" hidden class="bg-surface border border-border rounded-xl p-gutter-xl text-center flex flex-col items-center gap-2">
            <i data-lucide="megaphone-off" class="w-10 h-10 text-text-muted"></i>
            <h2 class="font-headline text-title-md text-text-primary">Belum Ada Pengumuman yang Sesuai Filter</h2>
            <p class="font-body text-body-sm text-text-secondary">Ubah kata kunci pencarian atau buat pengumuman baru untuk dikirim ke kelas target.</p>
          </div>

          <div id="ann-list-cards" class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <!-- Card 1: Terbit (Admin TU - Semua Kelas) -->
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
                  <span class="font-mono text-mono-sm text-text-secondary">22 Des 2026 • 08:00</span>
                </div>
                <h2 class="font-headline text-title-md text-text-primary">Jadwal Pembagian Rapor Semester Ganjil 2026/2027</h2>
                <p class="font-body text-body-sm text-text-secondary">Pembagian rapor dilaksanakan Sabtu, 26 Desember 2026 pukul 08:30 WIB bersama wali murid di kelas masing-masing.</p>
              </div>
              <div class="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-primary-soft text-on-primary-soft font-label text-label-sm">Admin TU</span>
                  <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Semua Kelas</span>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-tab="detail" class="ann-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                  <button type="button" data-tab="buat" class="ann-nav-trigger font-label text-label-sm text-text-secondary hover:text-text-primary cursor-pointer">Edit</button>
                </div>
              </div>
            </article>

            <!-- Card 2: Terjadwal (Admin TU - Umum Sekolah) -->
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
                  <span class="font-mono text-mono-sm text-text-secondary">24 Des 2026 • 07:00</span>
                </div>
                <h2 class="font-headline text-title-md text-text-primary">Informasi Libur Akhir Semester &amp; Awal Masuk Genap</h2>
                <p class="font-body text-body-sm text-text-secondary">Libur semester dimulai 28 Desember 2026 hingga 10 Januari 2027. Kegiatan belajar aktif kembali 11 Januari 2027.</p>
              </div>
              <div class="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-primary-soft text-on-primary-soft font-label text-label-sm">Admin TU</span>
                  <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Umum Sekolah</span>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-tab="detail" class="ann-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                  <button type="button" data-tab="buat" class="ann-nav-trigger font-label text-label-sm text-text-secondary hover:text-text-primary cursor-pointer">Edit</button>
                </div>
              </div>
            </article>

            <!-- Card 3: Terbit (Guru Mapel - Kelas Diajar) -->
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
                  <span class="font-mono text-mono-sm text-text-secondary">21 Des 2026 • 13:15</span>
                </div>
                <h2 class="font-headline text-title-md text-text-primary">Remedial Matematika Wajib Bab Matriks &amp; Transformasi</h2>
                <p class="font-body text-body-sm text-text-secondary">Siswa yang nilainya di bawah KKM 75 wajib mengikuti sesi remedial di Ruang 204 hari Rabu pukul 14:00 WIB.</p>
              </div>
              <div class="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-accent-soft text-on-accent-soft font-label text-label-sm">Guru Mapel</span>
                  <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">X IPA 1, X IPA 3</span>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-tab="detail" class="ann-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                </div>
              </div>
            </article>

            <!-- Card 4: Draft (Wali Kelas XI IPA 2) -->
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Draft</span>
                  <span class="font-mono text-mono-sm text-text-secondary">Disimpan 22 Des</span>
                </div>
                <h2 class="font-headline text-title-md text-text-primary">Persiapan Piket Kebersihan &amp; Dekorasi Kelas XI IPA 2</h2>
                <p class="font-body text-body-sm text-text-secondary">Draf pengumuman khusus siswa XI IPA 2 terkait persiapan ruang kelas sebelum kedatangan wali murid.</p>
              </div>
              <div class="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Wali Kelas</span>
                  <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">XI IPA 2</span>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-tab="buat" class="ann-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Lanjutkan Edit</button>
                </div>
              </div>
            </article>
          </div>
        </section>

        <!-- TAB 2: BUAT / EDIT PENGUMUMAN & PILIH TARGET PENERIMA -->
        <section id="tab-buat" hidden class="ann-panel grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
          <form class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div class="flex items-center justify-between border-b border-border pb-3">
              <h2 class="font-headline text-title-lg text-text-primary">Form Buat / Edit Pengumuman</h2>
              <span class="px-2.5 py-1 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Pengirim Otomatis: <strong id="form-sender-name">Rina Wulandari (Admin TU)</strong></span>
            </div>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Judul Pengumuman</span>
              <input type="text" value="Jadwal Pembagian Rapor Semester Ganjil 2026/2027" class="rounded-md border-border font-body text-body-sm" placeholder="Masukkan judul pengumuman yang jelas">
            </label>

            <!-- Rich Text Editor -->
            <div class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Isi Pengumuman (Rich Text Editor)</span>
              <div class="border border-border rounded-lg overflow-hidden">
                <div class="bg-surface-subtle border-b border-border px-3 py-2 flex flex-wrap items-center gap-2">
                  <button type="button" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer"><strong>B</strong></button>
                  <button type="button" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm italic cursor-pointer">I</button>
                  <button type="button" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm underline cursor-pointer">U</button>
                  <button type="button" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer">• List</button>
                  <button type="button" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer">Link</button>
                </div>
                <textarea rows="5" class="w-full border-0 p-3 font-body text-body-sm focus:ring-0">Yth. Bapak/Ibu Guru dan seluruh Siswa SMA Negeri 1 Nusantara, bersama ini kami sampaikan bahwa pembagian rapor Semester Ganjil Tahun Ajaran 2026/2027 akan dilaksanakan pada hari Sabtu, 26 Desember 2026 pukul 08:30 WIB di ruang kelas masing-masing.</textarea>
              </div>
            </div>

            <!-- Lampiran File / Gambar -->
            <div class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Lampiran File atau Gambar</span>
              <div class="border border-dashed border-border-strong rounded-lg p-4 bg-surface-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <i data-lucide="paperclip" class="w-5 h-5 text-primary"></i>
                  <div>
                    <p class="font-label text-label-sm text-text-primary">Surat_Edaran_Rapor_Ganjil_2026.pdf (420 KB)</p>
                    <p class="font-body text-label-sm text-on-surface-subtle">Mendukung PDF, DOCX, JPG, PNG maksimal 10 MB</p>
                  </div>
                </div>
                <button type="button" data-toast-msg="File lampiran berhasil ditambahkan" class="toast-trigger px-3 py-1.5 rounded-md bg-surface border border-border font-label text-label-sm cursor-pointer">Unggah Lampiran</button>
              </div>
            </div>

            <!-- Jadwal Publikasi & Berakhir -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Tanggal Publikasi</span>
                <input type="date" value="2026-12-22" class="rounded-md border-border font-body text-body-sm">
              </label>
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Waktu Publikasi</span>
                <input type="time" value="08:00" class="rounded-md border-border font-body text-body-sm">
              </label>
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Tanggal Berakhir</span>
                <input type="date" value="2027-01-10" class="rounded-md border-border font-body text-body-sm">
              </label>
            </div>

            <!-- Action Buttons -->
            <div class="pt-3 border-t border-border flex flex-wrap items-center justify-end gap-2">
              <button type="button" data-toast-msg="Pengumuman disimpan sebagai Draft" class="toast-trigger px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-md cursor-pointer">Simpan Draft</button>
              <button type="button" data-toast-msg="Pengumuman dijadwalkan untuk publikasi otomatis" class="toast-trigger px-4 py-2 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-md cursor-pointer">Jadwalkan</button>
              <button type="button" data-confirm-publish="true" class="publish-confirm-btn px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md shadow-sm cursor-pointer">Terbitkan Sekarang</button>
            </div>
          </form>

          <!-- Target Penerima Panel (Role-Restricted) -->
          <aside class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div>
              <h3 class="font-headline text-title-md text-text-primary">Pilih Target Penerima</h3>
              <p id="target-restriction-note" class="font-body text-body-sm text-text-secondary">Admin TU dapat memilih semua kelas, umum sekolah, atau multi-kelas tertentu.</p>
            </div>

            <div class="flex flex-col gap-2">
              <label id="opt-all-school" class="flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-surface-subtle cursor-pointer">
                <input type="radio" name="target-mode" value="umum" class="text-primary focus:ring-primary">
                <span class="font-label text-label-sm text-text-primary">Pengumuman Umum Sekolah (Guru &amp; Siswa)</span>
              </label>
              <label id="opt-all-classes" class="flex items-center gap-2.5 p-2.5 rounded-lg border border-primary bg-primary-soft cursor-pointer">
                <input type="radio" name="target-mode" value="semua-kelas" checked class="text-primary focus:ring-primary">
                <span class="font-label text-label-sm text-on-primary-soft">Semua Kelas (42 Rombel)</span>
              </label>
              <label class="flex items-center gap-2.5 p-2.5 rounded-lg border border-border bg-surface cursor-pointer">
                <input type="radio" name="target-mode" value="pilih-kelas" class="text-primary focus:ring-primary">
                <span class="font-label text-label-sm text-text-primary">Pilih Satu / Beberapa Kelas</span>
              </label>
            </div>

            <div class="flex flex-col gap-2">
              <span class="font-label text-label-sm text-text-secondary">Daftar Kelas (Multi-Select Checkbox)</span>
              <div id="class-checkbox-list" class="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" checked class="rounded text-primary"> <span>X IPA 1</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>X IPA 2</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" checked class="rounded text-primary"> <span>X IPA 3</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>XI IPA 1</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-primary bg-primary-soft text-body-sm cursor-pointer"><input type="checkbox" checked class="rounded text-primary"> <span class="font-medium">XI IPA 2</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>XI IPS 1</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>XII IPA 1</span></label>
                <label class="flex items-center gap-2 p-2 rounded border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>XII IPS 2</span></label>
              </div>
            </div>
          </aside>
        </section>

        <!-- TAB 3: DETAIL PENGUMUMAN -->
        <section id="tab-detail" hidden class="ann-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
              <span class="font-mono text-mono-sm text-text-secondary">Dipublikasikan 22 Des 2026 • 08:00 WIB</span>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-tab="buat" class="ann-nav-trigger px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm cursor-pointer">Edit</button>
              <button type="button" data-toast-msg="Pengumuman dipindahkan ke Arsip" class="toast-trigger px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm cursor-pointer">Arsipkan</button>
            </div>
          </div>
          <h2 class="font-headline text-headline-md text-text-primary">Jadwal Pembagian Rapor Semester Ganjil 2026/2027</h2>
          <p class="font-body text-body-md text-text-secondary">Pengirim: <strong class="text-text-primary">Rina Wulandari, S.Kom (Admin Sekolah / TU)</strong> • Target: <strong class="text-text-primary">Semua Kelas (42 Rombel)</strong></p>
          <div class="p-4 rounded-lg bg-background border border-border font-body text-body-md text-text-primary leading-relaxed">
            Yth. Bapak/Ibu Guru dan seluruh Siswa SMA Negeri 1 Nusantara, bersama ini kami sampaikan bahwa pembagian rapor Semester Ganjil Tahun Ajaran 2026/2027 akan dilaksanakan pada hari Sabtu, 26 Desember 2026 pukul 08:30 WIB di ruang kelas masing-masing bersama wali murid.
          </div>
          <div class="flex items-center justify-between p-3 rounded-lg bg-surface-subtle border border-border">
            <div class="flex items-center gap-2.5">
              <i data-lucide="file-text" class="w-5 h-5 text-primary"></i>
              <span class="font-label text-label-sm text-text-primary">Surat_Edaran_Rapor_Ganjil_2026.pdf (420 KB)</span>
            </div>
            <button type="button" data-toast-msg="Mengunduh lampiran PDF..." class="toast-trigger px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Unduh Lampiran</button>
          </div>
        </section>

        <!-- TAB 4: TERJADWAL, TAB 5: RIWAYAT, TAB 6: ARSIP -->
        <section id="tab-terjadwal" hidden class="ann-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terjadwal (Menunggu Waktu Publikasi)</h2>
          <div class="divide-y divide-border">
            <div class="py-3 flex items-center justify-between gap-4">
              <div>
                <p class="font-label text-label-md text-text-primary">Informasi Libur Akhir Semester &amp; Awal Masuk Genap</p>
                <p class="font-body text-body-sm text-text-secondary">Jadwal Terbit: 24 Des 2026, 07:00 WIB • Target: Umum Sekolah</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
            </div>
            <div class="py-3 flex items-center justify-between gap-4">
              <div>
                <p class="font-label text-label-md text-text-primary">Pendaftaran Ekstrakurikuler Semester Genap</p>
                <p class="font-body text-body-sm text-text-secondary">Jadwal Terbit: 04 Jan 2027, 08:00 WIB • Target: Kelas X &amp; XI</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
            </div>
          </div>
        </section>

        <section id="tab-riwayat" hidden class="ann-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 class="font-headline text-title-lg text-text-primary">Riwayat Pengumuman Terkirim</h2>
          <p class="font-body text-body-sm text-text-secondary">Log pengumuman yang pernah diterbitkan oleh Admin TU, Guru, dan Wali Kelas.</p>
          <div class="divide-y divide-border font-body text-body-sm">
            <div class="py-3 flex items-center justify-between"><span>22 Des 2026 — Jadwal Pembagian Rapor Semester Ganjil</span><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span></div>
            <div class="py-3 flex items-center justify-between"><span>21 Des 2026 — Remedial Matematika Wajib (X IPA 1, X IPA 3)</span><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span></div>
          </div>
        </section>

        <section id="tab-arsip" hidden class="ann-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 class="font-headline text-title-lg text-text-primary">Arsip Pengumuman Lama</h2>
          <div class="py-3 flex items-center justify-between border-t border-border font-body text-body-sm">
            <span>01 Des 2026 — Tata Tertib Pelaksanaan UAS Semester Ganjil</span>
            <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Arsip</span>
          </div>
        </section>

        <!-- TAB 7: STATISTIK & STATUS DIBACA -->
        <section id="tab-statistik" hidden class="ann-panel flex flex-col gap-gutter-md">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
              <span class="font-label text-label-sm text-text-secondary">Total Penerima Target</span>
              <p class="font-headline text-headline-lg text-text-primary tabular-nums mt-1">1.428 Siswa</p>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
              <span class="font-label text-label-sm text-text-secondary">Sudah Membaca</span>
              <p class="font-headline text-headline-lg text-success tabular-nums mt-1">1.304 (91,3%)</p>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
              <span class="font-label text-label-sm text-text-secondary">Belum Membaca</span>
              <p class="font-headline text-headline-lg text-warning tabular-nums mt-1">124 Siswa</p>
            </article>
          </div>
        </section>

      </main>
    </div>
  </div>

  <!-- Confirmation Dialog -->
  <div id="publish-modal" hidden class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
      <h3 class="font-headline text-title-md text-text-primary">Terbitkan Pengumuman Sekarang?</h3>
      <p class="font-body text-body-sm text-text-secondary">Pengumuman akan langsung muncul pada notifikasi lonceng dan halaman pengumuman penerima yang dituju.</p>
      <div class="flex justify-end gap-2">
        <button id="publish-cancel" type="button" class="px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">Batal</button>
        <button id="publish-ok" type="button" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Ya, Terbitkan</button>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div id="toast-banner" hidden class="fixed bottom-5 right-5 z-50 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5 font-label text-label-sm">
    <i data-lucide="check-circle-2" class="w-4 h-4 text-accent shrink-0"></i>
    <span id="toast-message">Berhasil</span>
  </div>

  <script>
    lucide.createIcons();

    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; });
    const closeSidebar = () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; };
    document.getElementById('close-mobile-sidebar')?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);

    function switchTab(tabId) {
      document.querySelectorAll('.ann-panel').forEach(p => { p.hidden = p.id !== `tab-${tabId}`; });
      document.querySelectorAll('.ann-tab-btn').forEach(b => {
        const active = b.dataset.tab === tabId;
        b.classList.toggle('bg-surface', active);
        b.classList.toggle('text-text-primary', active);
        b.classList.toggle('shadow-sm', active);
        b.classList.toggle('text-on-surface-subtle', !active);
      });
      document.querySelectorAll('.ann-nav-btn').forEach(b => {
        const active = b.dataset.tab === tabId;
        b.classList.toggle('bg-primary', active);
        b.classList.toggle('text-on-primary', active);
        b.classList.toggle('text-border-strong', !active);
      });
      closeSidebar();
    }
    document.querySelectorAll('.ann-tab-btn, .ann-nav-btn, .ann-nav-trigger').forEach(b => {
      b.addEventListener('click', () => switchTab(b.dataset.tab));
    });

    // Role permission simulator
    const roleConfigs = {
      admin: {
        badge: 'Admin Sekolah / TU', avatar: 'RW', name: 'Rina Wulandari, S.Kom', sub: 'Admin Sekolah / TU',
        hint: 'Hak akses Admin Sekolah / TU: Dapat mengirim ke semua kelas, kelas tertentu, atau pengumuman umum sekolah.',
        note: 'Admin TU dapat memilih semua kelas, umum sekolah, atau multi-kelas tertentu.',
        allowAll: true
      },
      guru: {
        badge: 'Guru Mapel', avatar: 'RD', name: 'Ratna Dewi, S.Pd', sub: 'Guru Matematika',
        hint: 'Hak akses Guru: Hanya dapat mengirim pengumuman ke kelas yang diajar (X IPA 1, X IPA 3, XI IPA 2).',
        note: 'Terkunci: Hanya kelas yang Anda ajar yang dapat dipilih.',
        allowAll: false
      },
      walikelas: {
        badge: 'Wali Kelas', avatar: 'RD', name: 'Ratna Dewi, S.Pd', sub: 'Wali Kelas XI IPA 2',
        hint: 'Hak akses Wali Kelas: Hanya dapat mengirim pengumuman khusus kepada seluruh siswa kelas perwalian (XI IPA 2).',
        note: 'Terkunci otomatis ke kelas perwalian XI IPA 2.',
        allowAll: false
      }
    };

    document.querySelectorAll('.role-sim-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cfg = roleConfigs[btn.dataset.role];
        document.getElementById('sidebar-role-badge').textContent = cfg.badge;
        document.getElementById('sidebar-avatar').textContent = cfg.avatar;
        document.getElementById('sidebar-user-name').textContent = cfg.name;
        document.getElementById('sidebar-user-sub').textContent = cfg.sub;
        document.getElementById('role-permission-hint').textContent = cfg.hint;
        document.getElementById('target-restriction-note').textContent = cfg.note;
        document.getElementById('form-sender-name').textContent = `${cfg.name} (${cfg.badge})`;
        document.getElementById('opt-all-school').classList.toggle('opacity-40', !cfg.allowAll);
        document.getElementById('opt-all-classes').classList.toggle('opacity-40', !cfg.allowAll);
        document.querySelectorAll('.role-sim-btn').forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-surface', active);
          b.classList.toggle('text-text-primary', active);
          b.classList.toggle('shadow-sm', active);
          b.classList.toggle('text-on-surface-subtle', !active);
        });
      });
    });

    // Empty state toggle
    document.querySelectorAll('.list-state-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const isEmpty = btn.dataset.listState === 'empty';
        document.getElementById('ann-list-empty').hidden = !isEmpty;
        document.getElementById('ann-list-cards').hidden = isEmpty;
      });
    });

    // Toast & modal
    const toastEl = document.getElementById('toast-banner');
    const toastMsg = document.getElementById('toast-message');
    let tTimer;
    function showToast(msg) {
      toastMsg.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(tTimer);
      tTimer = setTimeout(() => { toastEl.hidden = true; }, 3000);
    }
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));

    const pubModal = document.getElementById('publish-modal');
    document.querySelector('.publish-confirm-btn')?.addEventListener('click', () => { pubModal.hidden = false; });
    document.getElementById('publish-cancel')?.addEventListener('click', () => { pubModal.hidden = true; });
    document.getElementById('publish-ok')?.addEventListener('click', () => {
      pubModal.hidden = true;
      showToast('Pengumuman berhasil diterbitkan ke penerima target');
      switchTab('daftar');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_sistem_pengumuman_terpusat
</script>
