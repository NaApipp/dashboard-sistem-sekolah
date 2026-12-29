<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <div id="mobile-sidebar-backdrop" hidden class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"></div>

    <!-- Sidebar Guru & Wali Kelas -->
    <aside id="app-sidebar" aria-label="Navigasi Guru dan Wali Kelas" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-state-change ease-state-change shrink-0" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between">
            <button id="close-mobile-sidebar" type="button" aria-label="Tutup menu" class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary cursor-pointer">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="flex items-center gap-gutter-sm">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Guru</span>
              <span class="font-body text-label-sm text-accent truncate">SMA Negeri 1 Nusantara</span>
            </div>
          </div>
        </div>

        <nav class="px-gutter-sm py-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Mengajar</span>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0"></i><span>Dashboard Guru</span>
            </a>
            <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
              <i data-lucide="user-check" class="w-4 h-4 shrink-0"></i><span>Absensi Mengajar</span>
            </a>
            <a href="../sims-guru-input-nilai/SimsGuruInputNilai.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="edit-3" class="w-4 h-4 shrink-0"></i><span>Input Nilai Mapel</span>
            </a>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html#pengumuman" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="megaphone" class="w-4 h-4 shrink-0"></i><span>Pengumuman</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums">4</span>
            </a>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html#buat-pengumuman" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="file-plus" class="w-4 h-4 shrink-0"></i><span>Buat Pengumuman</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Wali Kelas (XI IPA 2)</span>
            <a href="../sims-walikelas-ringkasan/SimsWaliKelasRingkasan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="users" class="w-4 h-4 shrink-0"></i><span>Ringkasan Kelas</span>
            </a>
            <a href="../sims-walikelas-absensi/SimsWaliKelasAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="calendar-check" class="w-4 h-4 shrink-0"></i><span>Rekap Absensi</span>
            </a>
            <a href="../sims-walikelas-nilai/SimsWaliKelasNilai.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="book-open" class="w-4 h-4 shrink-0"></i><span>Rekap Nilai &amp; Leger</span>
            </a>
            <a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="award" class="w-4 h-4 shrink-0"></i><span>Rapor Siswa</span>
            </a>
            <a href="../sims-walikelas-catatan/SimsWaliKelasCatatan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="clipboard-list" class="w-4 h-4 shrink-0"></i><span>Catatan Siswa</span>
            </a>
            <a href="../sims-walikelas-pengumuman/SimsWaliKelasPengumuman.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="send" class="w-4 h-4 shrink-0"></i><span>Pengumuman Kelas</span>
            </a>
          </div>
        </nav>
      </div>

      <div class="p-gutter-md border-t border-surface/10 flex items-center gap-gutter-sm">
        <span class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">RD</span>
        <div class="min-w-0 flex flex-col">
          <span class="font-label text-label-md text-on-secondary truncate">Ratna Dewi, S.Pd</span>
          <span class="font-body text-label-sm text-border-strong truncate">Matematika • Wali XI IPA 2</span>
        </div>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex flex-wrap items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <div class="flex flex-col min-w-0">
              <h1 class="font-headline text-title-md text-text-primary truncate">Absensi Mengajar — Matematika Wajib</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Presensi per jam pelajaran yang otomatis tersinkron ke Data Siswa TU, Wali Kelas &amp; Orang Tua</span>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button id="btn-all-present" type="button" class="px-3 py-1.5 rounded-md bg-success-soft hover:bg-green-200 text-on-success-soft font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="check-check" class="w-4 h-4"></i><span>Tandai Semua Hadir</span>
            </button>
            <button id="btn-save-absen" type="button" class="px-3.5 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="save" class="w-4 h-4"></i><span>Simpan &amp; Sinkronkan</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <!-- Pilih Kelas & Sesi Mengajar + Status Sinkron TU -->
        <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-label text-label-sm text-text-secondary mr-1">Jadwal Mengajar Hari Ini:</span>
              <button type="button" data-kelas="XI IPA 2" data-jam="Jam 1–2 (07:15–08:45)" data-total="34" class="kelas-tab px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm cursor-pointer">XI IPA 2 • Jam 1–2</button>
              <button type="button" data-kelas="XI IPA 1" data-jam="Jam 3–4 (09:00–10:30)" data-total="35" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">XI IPA 1 • Jam 3–4</button>
              <button type="button" data-kelas="X MIPA 3" data-jam="Jam 5–6 (10:45–12:15)" data-total="36" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">X MIPA 3 • Jam 5–6</button>
              <button type="button" data-kelas="XII IPA 1" data-jam="Jam 7–8 (13:00–14:30)" data-total="32" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">XII IPA 1 • Jam 7–8</button>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm flex items-center gap-1.5">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i><span>Sinkron Data Siswa TU</span>
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-border">
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Tanggal Pertemuan</span>
              <input type="date" value="2026-12-27" class="rounded-lg border-border bg-background font-body text-body-sm">
            </label>
            <div class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col justify-center">
              <span class="font-label text-label-sm text-on-surface-subtle">Sesi Aktif</span>
              <span id="info-sesi" class="font-headline text-title-md text-text-primary">XI IPA 2 • Jam 1–2</span>
            </div>
            <div class="p-3 rounded-lg bg-success-soft border border-border flex flex-col justify-center">
              <span class="font-label text-label-sm text-on-success-soft">Hadir Saat Ini</span>
              <span id="count-hadir" class="font-headline text-title-lg text-text-primary tabular-nums">33 / 34 Siswa</span>
            </div>
            <div class="p-3 rounded-lg bg-warning-soft border border-border flex flex-col justify-center">
              <span class="font-label text-label-sm text-on-warning-soft">Tidak Hadir</span>
              <span id="count-absen" class="font-headline text-title-lg text-text-primary tabular-nums">0 S • 1 I • 0 A</span>
            </div>
          </div>
        </section>

        <!-- Pengajuan Izin Masuk dari Siswa / Orang Tua -->
        <section class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-start gap-3">
            <div class="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
              <i data-lucide="mail-check" class="w-4 h-4"></i>
            </div>
            <div>
              <p class="font-label text-label-md text-text-primary">1 Pengajuan Izin Terverifikasi dari Portal Siswa / Orang Tua</p>
              <p class="font-body text-body-sm text-on-primary-soft">Nadia Putri Pratama (NISN 0084921034) • Izin Mengikuti Lomba KIR Tingkat Kota (Surat Tugas Terlampir).</p>
            </div>
          </div>
          <button type="button" data-toast-msg="Surat izin Nadia Putri Pratama (PDF) dibuka." class="toast-btn px-3 py-1.5 rounded-md bg-surface border border-border text-text-primary font-label text-label-sm cursor-pointer shrink-0 self-start sm:self-center">
            Lihat Surat Izin
          </button>
        </section>

        <!-- Materi Hari Ini / Jurnal Mengajar Singkat -->
        <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <i data-lucide="book-open-check" class="w-4 h-4 text-primary"></i>
              <h2 class="font-headline text-title-md text-text-primary">Materi Hari Ini &amp; Jurnal Mengajar</h2>
            </div>
            <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Tersinkron ke Kepala Sekolah &amp; TU</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <label class="md:col-span-5 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Topik / Kompetensi Dasar</span>
              <input type="text" value="Persamaan Trigonometri &amp; Penerapannya" class="rounded-lg border-border bg-background font-body text-body-sm">
            </label>
            <label class="md:col-span-3 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Metode KBM</span>
              <select class="rounded-lg border-border bg-background font-body text-body-sm">
                <option selected>Tatap Muka &amp; Diskusi</option>
                <option>Latihan Soal Mandiri</option>
                <option>Praktikum / Proyek</option>
                <option>Evaluasi / Ulangan</option>
              </select>
            </label>
            <label class="md:col-span-3 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Catatan Perkembangan Kelas</span>
              <input type="text" value="Kelas kondusif, 33 siswa aktif." class="rounded-lg border-border bg-background font-body text-body-sm">
            </label>
            <div class="md:col-span-1">
              <button type="button" data-toast-msg="Jurnal mengajar hari ini tersimpan dan tersinkron ke Kepala Sekolah &amp; TU." class="toast-btn w-full px-3 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm cursor-pointer">Simpan</button>
            </div>
          </div>
        </section>

        <!-- Tabel Presensi Siswa -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 id="table-title" class="font-headline text-title-lg text-text-primary">Daftar Hadir Siswa — XI IPA 2</h2>
              <p class="font-body text-body-sm text-text-secondary">Data siswa otomatis ditarik dari Data Induk TU. Klik status untuk mengubah kehadiran.</p>
            </div>
            <span class="font-mono text-mono-sm text-text-secondary">Total: 34 Siswa Terdaftar</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">NIS</th>
                  <th class="py-3 px-4">Nama Siswa</th>
                  <th class="py-3 px-4">Status Kehadiran</th>
                  <th class="py-3 px-4">Keterangan / Catatan</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr class="att-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250101</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Ahmad Fauzan</td>
                  <td class="py-3 px-4">
                    <div class="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 gap-1">
                      <button type="button" data-status="H" class="att-btn px-2.5 py-1 rounded bg-success text-on-primary font-label text-label-sm cursor-pointer">Hadir</button>
                      <button type="button" data-status="S" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Sakit</button>
                      <button type="button" data-status="I" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Izin</button>
                      <button type="button" data-status="A" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Alpa</button>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Opsional..." class="w-full min-w-[180px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="att-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250102</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Nadia Putri Pratama</td>
                  <td class="py-3 px-4">
                    <div class="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 gap-1">
                      <button type="button" data-status="H" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Hadir</button>
                      <button type="button" data-status="S" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Sakit</button>
                      <button type="button" data-status="I" class="att-btn px-2.5 py-1 rounded bg-warning text-on-primary font-label text-label-sm cursor-pointer">Izin</button>
                      <button type="button" data-status="A" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Alpa</button>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" value="Izin Lomba KIR (Surat Terlampir)" class="w-full min-w-[180px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="att-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250103</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Rizky Ramadhan</td>
                  <td class="py-3 px-4">
                    <div class="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 gap-1">
                      <button type="button" data-status="H" class="att-btn px-2.5 py-1 rounded bg-success text-on-primary font-label text-label-sm cursor-pointer">Hadir</button>
                      <button type="button" data-status="S" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Sakit</button>
                      <button type="button" data-status="I" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Izin</button>
                      <button type="button" data-status="A" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Alpa</button>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Opsional..." class="w-full min-w-[180px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="att-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250104</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Siti Aisyah</td>
                  <td class="py-3 px-4">
                    <div class="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 gap-1">
                      <button type="button" data-status="H" class="att-btn px-2.5 py-1 rounded bg-success text-on-primary font-label text-label-sm cursor-pointer">Hadir</button>
                      <button type="button" data-status="S" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Sakit</button>
                      <button type="button" data-status="I" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Izin</button>
                      <button type="button" data-status="A" class="att-btn px-2.5 py-1 rounded text-on-surface-subtle hover:bg-surface font-label text-label-sm cursor-pointer">Alpa</button>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Opsional..." class="w-full min-w-[180px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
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

    const toastEl = document.getElementById('toast-banner');
    const toastMsg = document.getElementById('toast-message');
    let timer;
    function showToast(msg) {
      toastMsg.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => { toastEl.hidden = true; }, 3000);
    }
    document.querySelectorAll('.toast-btn').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));

    let activeKelas = 'XI IPA 2';
    document.querySelectorAll('.kelas-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.kelas-tab').forEach(t => {
          t.classList.remove('bg-primary', 'text-on-primary');
          t.classList.add('bg-surface-subtle', 'text-on-surface-subtle');
        });
        tab.classList.remove('bg-surface-subtle', 'text-on-surface-subtle');
        tab.classList.add('bg-primary', 'text-on-primary');
        activeKelas = tab.dataset.kelas;
        document.getElementById('info-sesi').textContent = `${activeKelas} • ${tab.dataset.jam.split(' ')[0]} ${tab.dataset.jam.split(' ')[1]}`;
        document.getElementById('table-title').textContent = `Daftar Hadir Siswa — ${activeKelas}`;
      });
    });

    function setBtnActive(row, status) {
      const colors = { H: 'bg-success text-on-primary', S: 'bg-primary text-on-primary', I: 'bg-warning text-on-primary', A: 'bg-error text-on-error' };
      row.querySelectorAll('.att-btn').forEach(btn => {
        btn.className = 'att-btn px-2.5 py-1 rounded font-label text-label-sm cursor-pointer ' +
          (btn.dataset.status === status ? colors[status] : 'text-on-surface-subtle hover:bg-surface');
      });
    }

    document.querySelectorAll('.att-row').forEach(row => {
      row.querySelectorAll('.att-btn').forEach(btn => {
        btn.addEventListener('click', () => setBtnActive(row, btn.dataset.status));
      });
    });

    document.getElementById('btn-all-present')?.addEventListener('click', () => {
      document.querySelectorAll('.att-row').forEach(row => setBtnActive(row, 'H'));
      showToast(`Seluruh siswa kelas ${activeKelas} ditandai Hadir.`);
    });

    document.getElementById('btn-save-absen')?.addEventListener('click', () => {
      showToast(`Absensi ${activeKelas} disimpan & disinkronkan ke Admin TU, Wali Kelas, dan Portal Siswa.`);
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_absensi_mengajar_per_kelas_mapel
</script>
