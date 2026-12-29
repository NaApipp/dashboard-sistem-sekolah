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
            <a href="../sims-walikelas-ringkasan/SimsWaliKelasRingkasan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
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
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <div class="flex flex-col min-w-0">
              <h1 class="font-headline text-title-md text-text-primary truncate">Ringkasan &amp; Data Siswa — XI IPA 2</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Wali Kelas: Ratna Dewi, S.Pd • Semester Ganjil 2026/2027</span>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <a href="../sims-walikelas-absensi/SimsWaliKelasAbsensi.html" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-subtle hover:bg-border/60 border border-border text-text-primary font-label text-label-sm">
              <i data-lucide="calendar-check" class="w-3.5 h-3.5 text-primary"></i><span>Input Absensi</span>
            </a>
            <button id="toggle-add-student" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer">
              <i data-lucide="user-plus" class="w-3.5 h-3.5"></i><span>Perbarui Data Siswa</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- KPI Summary Cards -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Total Siswa Perwalian</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">34 Siswa</span>
            <span class="font-body text-label-sm text-on-surface-subtle">16 Laki-laki • 18 Perempuan</span>
          </article>
          <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-success-soft">Kehadiran Bulan Ini</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">97,1%</span>
            <span class="font-body text-label-sm text-on-success-soft">1 Izin hari ini • 0 Alpa</span>
          </article>
          <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-primary-soft">Kesiapan Rapor Semester</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">32 / 34</span>
            <span class="font-body text-label-sm text-on-primary-soft">2 siswa menunggu catatan wali</span>
          </article>
          <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-warning-soft">Catatan Bimbingan Aktif</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">3 Siswa</span>
            <span class="font-body text-label-sm text-on-warning-soft">2 prestasi • 1 pembinaan</span>
          </article>
        </section>

        <!-- Form Input / Pembaruan Biodata Singkat Siswa -->
        <section id="form-update-student" class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Input / Perbarui Kontak &amp; Data Wali Siswa</h2>
              <p class="font-body text-body-sm text-text-secondary">Wali kelas dapat memperbarui nomor WhatsApp orang tua, alamat domisili, atau status ekstrakurikuler siswa XI IPA 2.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm self-start">Kelas XI IPA 2</span>
          </div>

          <form id="student-quick-form" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Pilih Siswa</span>
              <select class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>20250101 — Ahmad Fauzan</option>
                <option>20250102 — Nadia Putri Pratama</option>
                <option>20250103 — Rizky Ramadhan</option>
                <option>20250104 — Siti Aisyah</option>
                <option>20250105 — Dimas Pratama</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">No. HP / WhatsApp Orang Tua</span>
              <input type="tel" value="0812-3456-7890" class="rounded-lg border-border bg-background font-mono text-body-sm">
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Ekstrakurikuler Utama</span>
              <select class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>KIR &amp; Olimpiade Sains</option>
                <option>Pramuka</option>
                <option>Basket</option>
                <option>Paduan Suara</option>
                <option>PMR</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Status Kehadiran Hari Ini</span>
              <select class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>Hadir</option>
                <option>Izin</option>
                <option>Sakit</option>
                <option>Alpa</option>
              </select>
            </label>
            <div class="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-end gap-2 pt-1">
              <button type="reset" class="px-4 py-2 rounded-lg bg-surface-subtle hover:bg-border/50 text-on-surface-subtle font-label text-label-sm cursor-pointer">Reset</button>
              <button type="submit" class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
                <i data-lucide="save" class="w-4 h-4"></i><span>Simpan Perubahan Data</span>
              </button>
            </div>
          </form>
        </section>

        <!-- Daftar Siswa Kelas XI IPA 2 -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Daftar Siswa XI IPA 2</h2>
              <p class="font-body text-body-sm text-text-secondary">Menampilkan ringkasan kehadiran, rata-rata nilai, dan kesiapan rapor per siswa.</p>
            </div>
            <div class="flex items-center gap-2">
              <div class="relative">
                <i data-lucide="search" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input id="search-student" type="search" placeholder="Cari nama atau NIS..." class="pl-9 pr-3 py-2 rounded-lg border-border bg-background font-body text-body-sm w-56">
              </div>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">NIS</th>
                  <th class="py-3 px-4">Nama Siswa</th>
                  <th class="py-3 px-4">Kontak Wali</th>
                  <th class="py-3 px-4 text-right">Kehadiran</th>
                  <th class="py-3 px-4 text-right">Rata-Rata</th>
                  <th class="py-3 px-4">Status Rapor</th>
                  <th class="py-3 px-4 text-right">Aksi Cepat</th>
                </tr>
              </thead>
              <tbody id="student-table-body" class="divide-y divide-border font-body text-body-sm">
                <tr class="hover:bg-surface-subtle/60">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250101</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Ahmad Fauzan</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">0812-3456-7890</td>
                  <td class="py-3 px-4 text-right tabular-nums">100%</td>
                  <td class="py-3 px-4 text-right font-label tabular-nums text-primary">91,4</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Siap Cetak</span></td>
                  <td class="py-3 px-4 text-right"><a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="font-label text-label-sm text-primary hover:underline">Buka Rapor</a></td>
                </tr>
                <tr class="hover:bg-surface-subtle/60">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250102</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Nadia Putri Pratama</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">0813-9821-1102</td>
                  <td class="py-3 px-4 text-right tabular-nums">95,8%</td>
                  <td class="py-3 px-4 text-right font-label tabular-nums text-primary">89,2</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Siap Cetak</span></td>
                  <td class="py-3 px-4 text-right"><a href="../sims-walikelas-catatan/SimsWaliKelasCatatan.html" class="font-label text-label-sm text-primary hover:underline">Catatan</a></td>
                </tr>
                <tr class="hover:bg-surface-subtle/60">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250103</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Rizky Ramadhan</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">0852-7710-4431</td>
                  <td class="py-3 px-4 text-right tabular-nums">91,7%</td>
                  <td class="py-3 px-4 text-right font-label tabular-nums text-text-primary">82,5</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Perlu Catatan</span></td>
                  <td class="py-3 px-4 text-right"><a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="font-label text-label-sm text-primary hover:underline">Isi Catatan</a></td>
                </tr>
                <tr class="hover:bg-surface-subtle/60">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250104</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Siti Aisyah</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">0811-6620-8821</td>
                  <td class="py-3 px-4 text-right tabular-nums">98,5%</td>
                  <td class="py-3 px-4 text-right font-label tabular-nums text-primary">88,7</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Siap Cetak</span></td>
                  <td class="py-3 px-4 text-right"><a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="font-label text-label-sm text-primary hover:underline">Buka Rapor</a></td>
                </tr>
                <tr class="hover:bg-surface-subtle/60">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250105</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Dimas Pratama</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">0819-4402-5591</td>
                  <td class="py-3 px-4 text-right tabular-nums">93,0%</td>
                  <td class="py-3 px-4 text-right font-label tabular-nums text-text-primary">81,8</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Perlu Catatan</span></td>
                  <td class="py-3 px-4 text-right"><a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="font-label text-label-sm text-primary hover:underline">Isi Catatan</a></td>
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

    document.getElementById('student-quick-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Data siswa XI IPA 2 berhasil diperbarui.');
    });

    document.getElementById('toggle-add-student')?.addEventListener('click', () => {
      document.getElementById('form-update-student').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('search-student')?.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('#student-table-body tr').forEach(tr => {
        tr.hidden = !tr.textContent.toLowerCase().includes(q);
      });
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_wali_kelas_ringkasan_data_siswa
</script>
