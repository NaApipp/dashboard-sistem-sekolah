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
            <a href="../sims-admin-tu-impor-excel/SimsAdminTuImporExcel.html" aria-current="page" class="flex items-center justify-between px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="file-spreadsheet" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Impor Excel</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-mono text-mono-sm">.XLSX</span>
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
              <span class="text-text-primary font-medium truncate">Impor Excel</span>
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
            <h1 class="font-headline text-headline-md text-text-primary">Unggah &amp; Impor Data Excel (.xlsx / .xls)</h1>
            <p class="font-body text-body-md text-text-secondary">Impor massal data induk siswa dan guru dari file Excel Dapodik atau template SIMS, lengkap dengan validasi kolom dan pratinjau akun otomatis.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <a href="../sims-superadmin-siswa/SimsSuperadminSiswa.html" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary">
              <i data-lucide="users" class="w-4 h-4"></i><span>Lihat Data Siswa</span>
            </a>
            <a href="../sims-superadmin-guru/SimsSuperadminGuru.html" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary">
              <i data-lucide="graduation-cap" class="w-4 h-4"></i><span>Lihat Data Guru</span>
            </a>
          </div>
        </div>

        <!-- Mode Switcher: Siswa vs Guru -->
        <div class="inline-flex p-1 rounded-xl bg-surface-subtle border border-border self-start">
          <button type="button" id="tab-siswa" onclick="switchExcelTab(&#39;siswa&#39;)" class="px-4 py-2 rounded-lg bg-surface text-text-primary shadow-sm font-label text-label-md flex items-center gap-2 cursor-pointer">
            <i data-lucide="users" class="w-4 h-4 text-primary"></i>
            <span>Impor Excel Data Siswa</span>
          </button>
          <button type="button" id="tab-guru" onclick="switchExcelTab(&#39;guru&#39;)" class="px-4 py-2 rounded-lg text-on-surface-subtle hover:text-text-primary font-label text-label-md flex items-center gap-2 cursor-pointer">
            <i data-lucide="graduation-cap" class="w-4 h-4"></i>
            <span>Impor Excel Data Guru &amp; Staf</span>
          </button>
        </div>

        <!-- Upload & Template Section -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <!-- Upload Dropzone -->
          <section class="lg:col-span-7 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div class="flex items-center justify-between">
              <div>
                <h2 id="upload-title" class="font-headline text-title-lg text-text-primary">1. Unggah Berkas Excel Data Siswa</h2>
                <p class="font-body text-body-sm text-text-secondary">Format yang didukung: <span class="font-mono text-mono-sm text-text-primary">.xlsx</span>, <span class="font-mono text-mono-sm text-text-primary">.xls</span>, atau <span class="font-mono text-mono-sm text-text-primary">.csv</span> (maks. 10 MB).</p>
              </div>
              <button type="button" onclick="downloadTemplate()" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface-subtle hover:bg-border/40 font-label text-label-sm text-on-surface-subtle cursor-pointer shrink-0">
                <i data-lucide="download" class="w-4 h-4 text-primary"></i>
                <span id="template-btn-text">Unduh Template Siswa.xlsx</span>
              </button>
            </div>

            <label for="excel-file-input" class="group relative flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed border-border-strong hover:border-primary bg-surface-subtle/60 hover:bg-primary-soft/40 transition-colors cursor-pointer text-center">
              <input id="excel-file-input" type="file" accept=".xlsx,.xls,.csv" class="sr-only" onchange="handleExcelSelect(this)">
              <div class="w-12 h-12 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center">
                <i data-lucide="file-spreadsheet" class="w-6 h-6"></i>
              </div>
              <div class="space-y-1">
                <p class="font-label text-label-lg text-text-primary">Seret file Excel ke sini, atau <span class="text-primary underline">pilih dari komputer</span></p>
                <p id="selected-file-label" class="font-body text-body-sm text-on-surface-subtle">Contoh terpilih: <span class="font-mono text-mono-sm text-text-primary">Data_Siswa_TA2026_2027.xlsx</span> (42 baris siap validasi)</p>
              </div>
            </label>

            <!-- Options -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label class="flex items-start gap-2.5 p-3 rounded-lg border border-border bg-surface cursor-pointer">
                <input type="checkbox" checked class="mt-0.5 rounded border-border text-primary focus:ring-primary">
                <span class="text-body-sm">
                  <span class="block font-label text-label-md text-text-primary">Buat akun login otomatis</span>
                  <span class="text-text-secondary">Username NISN/NIP &amp; password 2 digit akhir + tgl lahir (DDMMYYYY).</span>
                </span>
              </label>
              <label class="flex items-start gap-2.5 p-3 rounded-lg border border-border bg-surface cursor-pointer">
                <input type="checkbox" checked class="mt-0.5 rounded border-border text-primary focus:ring-primary">
                <span class="text-body-sm">
                  <span class="block font-label text-label-md text-text-primary">Perbarui data jika NISN/NIP ada</span>
                  <span class="text-text-secondary">Lewati duplikasi dan perbarui kelas atau jabatan terbaru.</span>
                </span>
              </label>
            </div>
          </section>

          <!-- Column Guide & Summary -->
          <aside class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <div class="space-y-3">
              <h2 class="font-headline text-title-lg text-text-primary">2. Struktur Kolom Wajib Excel</h2>
              <p id="column-desc" class="font-body text-body-sm text-text-secondary">Pastikan baris pertama (header) file Excel siswa memuat kolom berikut agar terbaca otomatis:</p>
              <div id="column-list-siswa" class="grid grid-cols-2 gap-2 font-mono text-mono-sm">
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">1. NISN *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">2. NIS</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">3. Nama_Lengkap *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">4. Tgl_Lahir (DDMMYYYY) *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">5. Kelas_Rombel *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">6. Nama_Wali_Murid</div>
              </div>
              <div id="column-list-guru" class="hidden grid grid-cols-2 gap-2 font-mono text-mono-sm">
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">1. NIP_NUPTK *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">2. Nama_Gelar *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">3. Tgl_Lahir (DDMMYYYY) *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">4. Jabatan *</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">5. Mapel_Utama</div>
                <div class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border">6. Status_Pegawai</div>
              </div>
            </div>

            <div class="p-3.5 rounded-lg bg-primary-soft border border-blue-200 text-on-primary-soft text-body-sm flex items-start gap-2.5">
              <i data-lucide="info" class="w-4 h-4 shrink-0 mt-0.5"></i>
              <span>Format tanggal lahir pada Excel disarankan teks <span class="font-mono text-mono-sm">DDMMYYYY</span> (misal <span class="font-mono text-mono-sm">14052009</span>) agar generator password akun massal berjalan akurat.</span>
            </div>
          </aside>
        </div>

        <!-- Excel Preview Table -->
        <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="px-gutter-lg py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">3. Pratinjau &amp; Validasi Baris Excel</h2>
              <p id="preview-summary" class="font-body text-body-sm text-text-secondary">Menampilkan sampel dari <span class="font-medium text-text-primary">Data_Siswa_TA2026_2027.xlsx</span> • 41 Valid, 1 Perlu Perbaikan.</p>
            </div>
            <div class="flex items-center gap-2">
              <a href="../sims-admin-tu-akun/SimsAdminTuAkun.html" class="px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary">Cek Kelola Akun</a>
              <button type="button" onclick="confirmExcelImport()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-md cursor-pointer">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                <span>Proses &amp; Simpan Data Excel</span>
              </button>
            </div>
          </div>

          <!-- Siswa Preview Table -->
          <div id="preview-table-siswa" class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border">
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Baris</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NISN (Username)</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Lengkap</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tgl Lahir</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Awal</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Validasi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr>
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">2</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">0094518821</td>
                  <td class="px-4 py-3 font-medium text-text-primary">Aulia Rahmawati</td>
                  <td class="px-4 py-3">X IPA 1</td>
                  <td class="px-4 py-3 font-mono text-mono-sm">18-03-2010</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-primary">2118032010</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Valid</span></td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">3</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">0094518822</td>
                  <td class="px-4 py-3 font-medium text-text-primary">Bagas Pratama</td>
                  <td class="px-4 py-3">X IPA 1</td>
                  <td class="px-4 py-3 font-mono text-mono-sm">05-11-2010</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-primary">2205112010</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Valid</span></td>
                </tr>
                <tr class="bg-warning-soft/20">
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">4</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">0094518823</td>
                  <td class="px-4 py-3 font-medium text-text-primary">Citra Kirana</td>
                  <td class="px-4 py-3">X IPS 2</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-error">Kosong</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">-</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Tgl lahir wajib diisi</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Guru Preview Table -->
          <div id="preview-table-guru" class="hidden overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border">
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Baris</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NIP (Username)</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama &amp; Gelar</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mapel / Jabatan</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tgl Lahir</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Awal</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Validasi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr>
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">2</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">199103152019031008</td>
                  <td class="px-4 py-3 font-medium text-text-primary">Dimas Saputra, S.Pd</td>
                  <td class="px-4 py-3">Fisika • Guru Mapel</td>
                  <td class="px-4 py-3 font-mono text-mono-sm">15-03-1991</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-primary">0815031991</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Valid</span></td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">3</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">198811242015022001</td>
                  <td class="px-4 py-3 font-medium text-text-primary">Siti Nurhaliza, M.Pd</td>
                  <td class="px-4 py-3">Bahasa Inggris • Guru Mapel</td>
                  <td class="px-4 py-3 font-mono text-mono-sm">24-11-1988</td>
                  <td class="px-4 py-3 font-mono text-mono-sm text-primary">0124111988</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Valid</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </main>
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

    let currentMode = 'siswa';
    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-text').textContent = msg;
      t.hidden = false;
      setTimeout(() => { t.hidden = true; }, 3000);
    }

    function switchExcelTab(mode) {
      currentMode = mode;
      const tabSiswa = document.getElementById('tab-siswa');
      const tabGuru = document.getElementById('tab-guru');
      const isSiswa = mode === 'siswa';

      tabSiswa.className = isSiswa
        ? 'px-4 py-2 rounded-lg bg-surface text-text-primary shadow-sm font-label text-label-md flex items-center gap-2 cursor-pointer'
        : 'px-4 py-2 rounded-lg text-on-surface-subtle hover:text-text-primary font-label text-label-md flex items-center gap-2 cursor-pointer';
      tabGuru.className = !isSiswa
        ? 'px-4 py-2 rounded-lg bg-surface text-text-primary shadow-sm font-label text-label-md flex items-center gap-2 cursor-pointer'
        : 'px-4 py-2 rounded-lg text-on-surface-subtle hover:text-text-primary font-label text-label-md flex items-center gap-2 cursor-pointer';

      document.getElementById('upload-title').textContent = isSiswa ? '1. Unggah Berkas Excel Data Siswa' : '1. Unggah Berkas Excel Data Guru & Staf';
      document.getElementById('template-btn-text').textContent = isSiswa ? 'Unduh Template Siswa.xlsx' : 'Unduh Template Guru.xlsx';
      document.getElementById('selected-file-label').innerHTML = isSiswa
        ? 'Contoh terpilih: <span class="font-mono text-mono-sm text-text-primary">Data_Siswa_TA2026_2027.xlsx</span> (42 baris siap validasi)'
        : 'Contoh terpilih: <span class="font-mono text-mono-sm text-text-primary">Data_Guru_GTK_2026.xlsx</span> (12 baris siap validasi)';
      document.getElementById('column-list-siswa').classList.toggle('hidden', !isSiswa);
      document.getElementById('column-list-guru').classList.toggle('hidden', isSiswa);
      document.getElementById('preview-table-siswa').classList.toggle('hidden', !isSiswa);
      document.getElementById('preview-table-guru').classList.toggle('hidden', isSiswa);
      document.getElementById('preview-summary').innerHTML = isSiswa
        ? 'Menampilkan sampel dari <span class="font-medium text-text-primary">Data_Siswa_TA2026_2027.xlsx</span> • 41 Valid, 1 Perlu Perbaikan.'
        : 'Menampilkan sampel dari <span class="font-medium text-text-primary">Data_Guru_GTK_2026.xlsx</span> • 12 Valid, 0 Bermasalah.';
    }

    function handleExcelSelect(input) {
      if (input.files && input.files[0]) {
        const name = input.files[0].name;
        document.getElementById('selected-file-label').innerHTML = `File dipilih: <span class="font-mono text-mono-sm text-text-primary">${name}</span> (Siap diproses)`;
        showToast(`File Excel "${name}" berhasil dimuat untuk pratinjau.`);
      }
    }

    function downloadTemplate() {
      showToast(currentMode === 'siswa' ? 'Mengunduh Template_Impor_Siswa.xlsx' : 'Mengunduh Template_Impor_Guru.xlsx');
    }

    function confirmExcelImport() {
      showToast(currentMode === 'siswa'
        ? '41 data siswa dari Excel berhasil disimpan & akun massal siap digunakan.'
        : '12 data guru dari Excel berhasil disimpan & akun massal siap digunakan.');
    }

    if (window.location.hash === '#guru') switchExcelTab('guru');
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_sekolah_tu_impor_excel_siswa_guru
</script>
