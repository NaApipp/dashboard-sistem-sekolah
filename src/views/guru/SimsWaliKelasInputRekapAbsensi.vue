<template>
  <div class="p-6 space-y-6">
<div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    

    <!-- Sidebar Guru & Wali Kelas -->
    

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
// Clean Vue SFC
</script>