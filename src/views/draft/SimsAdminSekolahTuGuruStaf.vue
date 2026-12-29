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
            <a href="../sims-superadmin-guru/SimsSuperadminGuru.html" aria-current="page" class="flex items-center justify-between px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="graduation-cap" class="w-4 h-4 shrink-0" aria-hidden="true"></i><span class="font-label text-label-md" data-design-text-token="label-md">Guru &amp; Staf</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft tabular-nums font-mono text-mono-sm">94</span>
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
              <span class="text-text-primary font-medium truncate">Guru &amp; Staf</span>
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
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Direktori Guru &amp; Staf</h1>
            <p class="font-body text-body-md text-text-secondary">78 guru pengajar dan 16 tenaga kependidikan aktif di SMA Negeri 1 Nusantara.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <a href="../sims-admin-tu-impor-excel/SimsAdminTuImporExcel.html#guru" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary"><i data-lucide="file-spreadsheet" class="w-4 h-4 text-primary"></i><span>Impor Excel (.xlsx)</span></a>
            <a href="../sims-admin-tu-tambah-guru/SimsAdminTuTambahGuru.html" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md"><i data-lucide="plus" class="w-4 h-4"></i><span>Tambah Guru / Staf</span></a>
          </div>
        </div>

        <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
          <input type="text" placeholder="Cari nama, NIP, atau NUPTK..." class="rounded-md border-border text-body-sm">
          <select aria-label="Filter Jabatan" class="rounded-md border-border text-body-sm"><option>Semua Jabatan</option><option>Guru Mata Pelajaran</option><option>Wali Kelas</option><option>Staf Tata Usaha</option></select>
          <select aria-label="Filter Status Kepegawaian" class="rounded-md border-border text-body-sm"><option>Semua Status</option><option>ASN / PNS</option><option>PPPK</option><option>Guru Tetap Yayasan</option></select>
        </div>

        <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border">
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Pendidik / Staf</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NIP / NUPTK</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Bidang / Mapel</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Beban Jam</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr>
                  <td class="px-4 py-3 font-medium text-text-primary">Ratna Dewi, S.Pd</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">198604122010012014</td>
                  <td class="px-4 py-3">Matematika Wajib • Wali XI IPA 2</td>
                  <td class="px-4 py-3 tabular-nums">24 JP/mgg</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">ASN • Sertifikasi</span></td>
                  <td class="px-4 py-3 text-right space-x-2">
                    <button type="button" data-open-modal="modal-guru-detail" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                    <button type="button" data-open-modal="modal-add-guru" class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Edit</button>
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium text-text-primary">Ahmad Fauzi, M.Pd</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">198907192014021003</td>
                  <td class="px-4 py-3">Bahasa Indonesia</td>
                  <td class="px-4 py-3 tabular-nums">22 JP/mgg</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">ASN • Sertifikasi</span></td>
                  <td class="px-4 py-3 text-right space-x-2">
                    <button type="button" data-open-modal="modal-guru-detail" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                    <button type="button" data-open-modal="modal-add-guru" class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Edit</button>
                  </td>
                </tr>
                <tr>
                  <td class="px-4 py-3 font-medium text-text-primary">Hendra Gunawan, S.E</td>
                  <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">6442768669130042</td>
                  <td class="px-4 py-3">Ekonomi &amp; Akuntansi</td>
                  <td class="px-4 py-3 tabular-nums">18 JP/mgg</td>
                  <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm">PPPK</span></td>
                  <td class="px-4 py-3 text-right space-x-2">
                    <button type="button" data-open-modal="modal-guru-detail" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Detail</button>
                    <button type="button" data-open-modal="modal-add-guru" class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer">Edit</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>
      </main>
    </div>
  </div>

  <!-- MODAL: GURU DETAIL & ADD/EDIT -->
  <div id="modal-guru-detail" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <div><h2 class="font-headline text-title-lg text-text-primary">Ratna Dewi, S.Pd</h2><p class="font-body text-body-sm text-text-secondary">NIP 198604122010012014 • Guru Matematika</p></div>
        <button type="button" data-close-modal="modal-guru-detail" class="p-1 text-text-secondary cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <dl class="grid grid-cols-2 gap-3 font-body text-body-sm">
        <div><dt class="text-text-secondary">Jabatan Tambahan</dt><dd class="font-medium">Wali Kelas XI IPA 2</dd></div>
        <div><dt class="text-text-secondary">Beban Mengajar</dt><dd class="font-medium">24 Jam Pelajaran / Minggu</dd></div>
        <div><dt class="text-text-secondary">Email</dt><dd class="font-mono text-mono-sm">ratna.dewi@sman1nusantara.sch.id</dd></div>
        <div><dt class="text-text-secondary">Sertifikasi</dt><dd class="text-success font-medium">Sudah Tersertifikasi (2018)</dd></div>
      </dl>
      <div class="flex justify-end gap-2"><button type="button" data-close-modal="modal-guru-detail" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Tutup</button></div>
    </div>
  </div>

  <div id="modal-add-guru" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">Tambah / Edit Guru &amp; Staf</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Nama &amp; Gelar *</label><input type="text" value="Ratna Dewi, S.Pd" class="w-full rounded-md border-border text-body-sm"></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">NIP / NUPTK</label><input type="text" value="198604122010012014" class="w-full rounded-md border-border font-mono text-body-sm"></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Status Kepegawaian</label><select class="w-full rounded-md border-border text-body-sm"><option>ASN / PNS</option><option>PPPK</option><option>Honorer</option></select></div>
        <div><label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran Utama</label><input type="text" value="Matematika Wajib" class="w-full rounded-md border-border text-body-sm"></div>
      </div>
      <div class="flex justify-end gap-2">
        <button type="button" data-close-modal="modal-add-guru" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
        <button type="button" data-close-modal="modal-add-guru" data-toast-msg="Data guru berhasil disimpan" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan</button>
      </div>
    </div>
  </div>

  <div id="modal-import-guru" hidden class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm">
    <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
      <div class="flex items-center justify-between border-b border-border pb-3">
        <h2 class="font-headline text-title-lg text-text-primary">Impor Data Guru &amp; Staf (CSV)</h2>
        <button type="button" data-close-modal="modal-import-guru" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <p class="font-body text-body-sm text-text-secondary">Unggah berkas CSV/Excel Dapodik GTK. Pastikan kolom <strong class="text-text-primary">NIP</strong> &amp; <strong class="text-text-primary">Tanggal Lahir (DDMMYYYY)</strong> terisi untuk pembuatan akun guru massal.</p>
      <div class="p-4 rounded-xl border-2 border-dashed border-border text-center font-body text-body-sm text-text-secondary">Seret berkas .csv / .xlsx ke sini atau klik untuk memilih</div>
      <div class="flex items-center justify-between gap-2 pt-1">
        <a href="../sims-admin-tu-akun/SimsAdminTuAkun.html" class="font-label text-label-sm text-primary hover:underline">Buka Kelola Akun Massal →</a>
        <div class="flex items-center gap-2">
          <button type="button" data-close-modal="modal-import-guru" data-toast-msg="Mengunduh template_impor_guru.csv" class="toast-trigger px-3 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer">Template CSV</button>
          <button type="button" data-close-modal="modal-import-guru" data-toast-msg="Impor data guru selesai: 3 guru baru siap dibuatkan akun" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Mulai Impor</button>
        </div>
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
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => {
      const t = document.getElementById('toast'); document.getElementById('toast-text').textContent = b.dataset.toastMsg; t.hidden = false; setTimeout(() => { t.hidden = true; }, 2500);
    }));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_sekolah_tu_guru_staf
</script>
