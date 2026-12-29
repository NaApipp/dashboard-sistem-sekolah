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
            <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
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
            <a href="../sims-walikelas-absensi/SimsWaliKelasAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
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
              <h1 class="font-headline text-title-md text-text-primary truncate">Input &amp; Rekap Absensi — XI IPA 2</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Presensi Harian &amp; Rekap Bulanan Desember 2026</span>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button id="btn-all-present" type="button" class="px-3 py-1.5 rounded-md bg-success-soft hover:bg-green-200 text-on-success-soft font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="check-check" class="w-4 h-4"></i><span>Tandai Semua Hadir</span>
            </button>
            <button id="btn-save-absensi" type="button" class="px-3.5 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="save" class="w-4 h-4"></i><span>Simpan Absensi</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- Filter Tanggal & Ringkasan Hari Ini -->
        <section class="grid grid-cols-1 lg:grid-cols-4 gap-gutter-md">
          <div class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
            <label class="flex-1 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Tanggal Presensi</span>
              <input type="date" value="2026-12-26" class="rounded-lg border-border bg-background font-body text-body-sm">
            </label>
            <label class="flex-1 min-w-0 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Sesi / Jam Pelajaran</span>
              <select class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>Absensi Harian Pagi (Wali Kelas)</option>
                <option>Jam 1–2 (07:15–08:45)</option>
                <option>Jam 3–4 (09:00–10:30)</option>
              </select>
            </label>
          </div>
          <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
            <span class="font-label text-label-sm text-on-success-soft">Hadir Hari Ini</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">33 / 34 Siswa</span>
          </article>
          <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
            <span class="font-label text-label-sm text-on-warning-soft">Sakit / Izin / Alpa</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">0 S • 1 I • 0 A</span>
          </article>
        </section>

        <!-- Tabel Input Presensi Harian -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Lembar Input Presensi Siswa</h2>
              <p class="font-body text-body-sm text-text-secondary">Pilih status kehadiran (Hadir, Sakit, Izin, Alpa) dan tambahkan keterangan jika diperlukan.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-surface-subtle border border-border font-mono text-mono-sm text-on-surface-subtle self-start">Sabtu, 26 Des 2026</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">No</th>
                  <th class="py-3 px-4">NIS</th>
                  <th class="py-3 px-4">Nama Siswa</th>
                  <th class="py-3 px-4">Status Kehadiran</th>
                  <th class="py-3 px-4">Keterangan</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr class="hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 tabular-nums text-text-secondary">1</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250101</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Ahmad Fauzan</td>
                  <td class="py-3 px-4">
                    <div class="flex flex-wrap gap-1.5">
                      <label class="cursor-pointer"><input type="radio" name="absen-1" value="H" checked class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-success-soft peer-checked:text-on-success-soft peer-checked:border-success font-label">Hadir</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-1" value="S" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-warning-soft peer-checked:text-on-warning-soft peer-checked:border-warning font-label">Sakit</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-1" value="I" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-primary-soft peer-checked:text-on-primary-soft peer-checked:border-primary font-label">Izin</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-1" value="A" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-red-50 peer-checked:text-error peer-checked:border-error font-label">Alpa</span></label>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Catatan opsional..." class="w-full rounded-md border-border bg-background font-body text-body-sm py-1.5"></td>
                </tr>
                <tr class="hover:bg-surface-subtle/50 bg-primary-soft/20">
                  <td class="py-3 px-4 tabular-nums text-text-secondary">2</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250102</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Nadia Putri Pratama</td>
                  <td class="py-3 px-4">
                    <div class="flex flex-wrap gap-1.5">
                      <label class="cursor-pointer"><input type="radio" name="absen-2" value="H" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-success-soft peer-checked:text-on-success-soft peer-checked:border-success font-label">Hadir</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-2" value="S" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-warning-soft peer-checked:text-on-warning-soft peer-checked:border-warning font-label">Sakit</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-2" value="I" checked class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-primary-soft peer-checked:text-on-primary-soft peer-checked:border-primary font-label">Izin</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-2" value="A" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-red-50 peer-checked:text-error peer-checked:border-error font-label">Alpa</span></label>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" value="Izin Lomba Olimpiade Matematika Provinsi" class="w-full rounded-md border-border bg-background font-body text-body-sm py-1.5"></td>
                </tr>
                <tr class="hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 tabular-nums text-text-secondary">3</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250103</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Rizky Ramadhan</td>
                  <td class="py-3 px-4">
                    <div class="flex flex-wrap gap-1.5">
                      <label class="cursor-pointer"><input type="radio" name="absen-3" value="H" checked class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-success-soft peer-checked:text-on-success-soft peer-checked:border-success font-label">Hadir</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-3" value="S" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-warning-soft peer-checked:text-on-warning-soft peer-checked:border-warning font-label">Sakit</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-3" value="I" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-primary-soft peer-checked:text-on-primary-soft peer-checked:border-primary font-label">Izin</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-3" value="A" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-red-50 peer-checked:text-error peer-checked:border-error font-label">Alpa</span></label>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Catatan opsional..." class="w-full rounded-md border-border bg-background font-body text-body-sm py-1.5"></td>
                </tr>
                <tr class="hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 tabular-nums text-text-secondary">4</td>
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250104</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Siti Aisyah</td>
                  <td class="py-3 px-4">
                    <div class="flex flex-wrap gap-1.5">
                      <label class="cursor-pointer"><input type="radio" name="absen-4" value="H" checked class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-success-soft peer-checked:text-on-success-soft peer-checked:border-success font-label">Hadir</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-4" value="S" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-warning-soft peer-checked:text-on-warning-soft peer-checked:border-warning font-label">Sakit</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-4" value="I" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-primary-soft peer-checked:text-on-primary-soft peer-checked:border-primary font-label">Izin</span></label>
                      <label class="cursor-pointer"><input type="radio" name="absen-4" value="A" class="sr-only peer"><span class="inline-block px-2.5 py-1 rounded-md border border-border bg-surface text-label-sm peer-checked:bg-red-50 peer-checked:text-error peer-checked:border-error font-label">Alpa</span></label>
                    </div>
                  </td>
                  <td class="py-3 px-4"><input type="text" placeholder="Catatan opsional..." class="w-full rounded-md border-border bg-background font-body text-body-sm py-1.5"></td>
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

    document.getElementById('btn-all-present')?.addEventListener('click', () => {
      document.querySelectorAll('input[type="radio"][value="H"]').forEach(r => { r.checked = true; });
      showToast('Semua siswa ditandai Hadir.');
    });

    document.getElementById('btn-save-absensi')?.addEventListener('click', () => {
      showToast('Absensi harian kelas XI IPA 2 berhasil disimpan.');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_wali_kelas_input_rekap_absensi
</script>
