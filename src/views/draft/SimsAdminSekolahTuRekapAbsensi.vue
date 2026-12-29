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
            <a href="../sims-admin-tu-absensi/SimsAdminTuAbsensi.html" aria-current="page" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary transition-colors duration-state-change">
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
              <span class="text-text-primary font-medium truncate">Absensi</span>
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
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Rekapitulasi Absensi Sekolah</h1>
            <p class="font-body text-body-md text-text-secondary">Pantau kehadiran harian siswa dan guru di seluruh rombel secara real-time.</p>
          </div>
          <button type="button" onclick="document.getElementById(&#39;toast&#39;).hidden = false; setTimeout(() =&gt; document.getElementById(&#39;toast&#39;).hidden = true, 2500);" class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer self-start">
            <i data-lucide="download" class="w-4 h-4"></i><span>Ekspor Rekap Excel</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm"><p class="text-label-sm text-text-secondary">Kehadiran Siswa Hari Ini</p><p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">96,4%</p><span class="text-label-sm text-success">1.377 Hadir dari 1.428</span></div>
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm"><p class="text-label-sm text-text-secondary">Sakit / Izin Terkonfirmasi</p><p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">39</p><span class="text-label-sm text-text-secondary">27 Sakit • 12 Izin</span></div>
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm"><p class="text-label-sm text-text-secondary">Tanpa Keterangan (Alfa)</p><p class="font-headline text-headline-md text-error tabular-nums mt-1">12</p><span class="text-label-sm text-text-secondary">Perlu tindak lanjut wali kelas</span></div>
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm"><p class="text-label-sm text-text-secondary">Kehadiran Guru</p><p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">98,7%</p><span class="text-label-sm text-success">77 Hadir • 1 Dinas Luar</span></div>
        </div>

        <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="px-gutter-lg py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 class="font-headline text-title-lg text-text-primary">Status Absensi per Kelas Hari Ini</h2>
            <input type="date" value="2026-12-26" class="rounded-md border-border text-body-sm">
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border">
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas / Rombel</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Hadir</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Sakit / Izin</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Alfa</th>
                  <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Input</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr><td class="px-4 py-3 font-medium">X IPA 1</td><td class="px-4 py-3">Ahmad Fauzi, M.Pd</td><td class="px-4 py-3 tabular-nums">35 / 36</td><td class="px-4 py-3 tabular-nums">1</td><td class="px-4 py-3 tabular-nums">0</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Lengkap</span></td></tr>
                <tr><td class="px-4 py-3 font-medium">XI IPA 2</td><td class="px-4 py-3">Ratna Dewi, S.Pd</td><td class="px-4 py-3 tabular-nums">34 / 35</td><td class="px-4 py-3 tabular-nums">1</td><td class="px-4 py-3 tabular-nums">0</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Lengkap</span></td></tr>
                <tr><td class="px-4 py-3 font-medium">XII IPS 1</td><td class="px-4 py-3">Hendra Gunawan, S.E</td><td class="px-4 py-3 tabular-nums">30 / 34</td><td class="px-4 py-3 tabular-nums">2</td><td class="px-4 py-3 tabular-nums text-error font-medium">2</td><td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Perlu Konfirmasi</span></td></tr>
              </tbody>
            </table>
          </div>
        </article>
      </main>
    </div>
  </div>
  <div id="toast" hidden role="status" class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"><i data-lucide="check-circle-2" class="w-4 h-4 text-accent"></i><span>Mengunduh Rekap_Absensi_2026.xlsx</span></div>
  <script>
    if (window.lucide) lucide.createIcons();
    const sidebar = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; });
    const closeSidebar = () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; };
    document.getElementById('close-mobile-sidebar')?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_sekolah_tu_rekap_absensi
</script>
