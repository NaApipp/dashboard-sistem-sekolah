<template>
  <div class="p-6 space-y-6">
<div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    

    <!-- Sidebar Guru & Wali Kelas -->
    

    <!-- Main Workspace -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Topbar with Bell Notification Dropdown -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <div class="flex flex-col min-w-0">
              <span class="font-headline text-title-md text-text-primary truncate">Halo, Ibu {{ auth.displayName }}</span>
              <span class="font-body text-label-sm text-text-secondary truncate">Guru Matematika &amp; Wali Kelas XI IPA 2</span>
            </div>
          </div>

          <div class="flex items-center gap-gutter-sm shrink-0 relative">
            <button type="button" data-view="buat-pengumuman" class="guru-nav-trigger hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i><span>Buat Pengumuman</span>
            </button>

            <!-- Bell Icon + Badge -->
            <button id="bell-btn" type="button" aria-label="Notifikasi pengumuman" aria-expanded="false" class="relative inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle cursor-pointer">
              <i data-lucide="bell" class="w-5 h-5"></i>
              <span id="bell-badge" class="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-error text-on-error font-mono text-mono-sm flex items-center justify-center tabular-nums">4</span>
            </button>

            <!-- Bell Dropdown -->
            <div id="bell-dropdown" hidden class="absolute right-0 top-12 w-80 sm:w-96 bg-surface border border-border rounded-xl shadow-xl overflow-hidden z-50">
              <div class="px-4 py-3 border-b border-border flex items-center justify-between bg-surface-subtle">
                <span class="font-headline text-title-md text-text-primary">Notifikasi Guru (4)</span>
                <button id="mark-all-read" type="button" class="font-label text-label-sm text-primary hover:underline cursor-pointer">Tandai Dibaca</button>
              </div>
              <div class="divide-y divide-border max-h-80 overflow-y-auto">
                <button type="button" data-view="pengumuman" class="guru-nav-trigger w-full text-left p-3.5 bg-primary-soft/50 hover:bg-primary-soft flex flex-col gap-1 cursor-pointer">
                  <div class="flex items-center justify-between">
                    <span class="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label text-label-sm">Admin TU</span>
                    <span class="font-mono text-mono-sm text-text-secondary">08:00 WIB</span>
                  </div>
                  <p class="font-label text-label-md text-text-primary">Batas Akhir Input Nilai Rapor: 24 Des 2026</p>
                  <p class="font-body text-body-sm text-text-secondary">Mohon finalisasi nilai UH, UTS, dan UAS sebelum pukul 16:00 WIB.</p>
                </button>
                <button type="button" data-view="pengumuman" class="guru-nav-trigger w-full text-left p-3.5 bg-primary-soft/50 hover:bg-primary-soft flex flex-col gap-1 cursor-pointer">
                  <div class="flex items-center justify-between">
                    <span class="px-2 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm">Admin TU</span>
                    <span class="font-mono text-mono-sm text-text-secondary">Kemarin</span>
                  </div>
                  <p class="font-label text-label-md text-text-primary">Jadwal Pembagian Rapor Semester Ganjil</p>
                  <p class="font-body text-body-sm text-text-secondary">Wali kelas dimohon menyiapkan ruang kelas masing-masing.</p>
                </button>
              </div>
              <div class="p-2.5 border-t border-border bg-surface-subtle text-center">
                <button type="button" data-view="pengumuman" class="guru-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Buka Halaman Pengumuman</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- VIEW 1: DASHBOA{{ auth.displayInitials }} GURU -->
        <div id="view-dashboard" class="guru-panel flex flex-col gap-gutter-lg">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-warning-soft">Belum Diabsen Hari Ini</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">1 Kelas</span>
              <span class="font-body text-body-sm text-on-surface-subtle">XI IPA 2 • Jam 3–4</span>
            </article>
            <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-primary-soft">Pengumuman Baru dari TU</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">4 Belum Dibaca</span>
              <span class="font-body text-body-sm text-on-surface-subtle">Klik lonceng atau menu Pengumuman</span>
            </article>
            <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
              <span class="font-label text-label-sm text-on-success-soft">Status Perwalian XI IPA 2</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">34 Siswa</span>
              <span class="font-body text-body-sm text-on-surface-subtle">Kehadiran 97,1% • 32/34 Rapor Siap</span>
            </article>
          </div>

          <!-- Jadwal Mengajar + Pengumuman Terbaru -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
              <h2 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Hari Ini</h2>
              <div class="p-3 rounded-lg bg-surface-subtle border border-border flex justify-between items-center">
                <div><p class="font-label text-label-md">X IPA 1 — Matematika Wajib</p><p class="font-body text-body-sm text-on-surface-subtle">07:15–08:45 • Ruang 201</p></div>
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Sudah Absen</span>
              </div>
              <div class="p-3 rounded-lg bg-primary-soft border border-primary/40 flex justify-between items-center">
                <div><p class="font-label text-label-md">XI IPA 2 — Matematika Wajib</p><p class="font-body text-body-sm text-on-surface-subtle">09:00–10:30 • Ruang 204</p></div>
                <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Berlangsung</span>
              </div>
            </section>

            <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terbaru dari TU</h2>
                <button type="button" data-view="pengumuman" class="guru-nav-trigger font-label text-label-sm text-primary hover:underline cursor-pointer">Lihat Semua</button>
              </div>
              <div class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
                <span class="font-label text-label-sm text-primary">Admin Sekolah / TU • 08:00 WIB</span>
                <p class="font-label text-label-md text-text-primary">Batas Akhir Input Nilai Rapor: 24 Des 2026</p>
                <p class="font-body text-body-sm text-on-surface-subtle text-balance">Mohon finalisasi nilai UH, UTS, dan UAS sebelum pukul 16:00 WIB.</p>
              </div>
            </section>
          </div>
        </div>

        <!-- VIEW 2: PENGUMUMAN GURU (FILTER + DETAIL + RIWAYAT) -->
        <div id="view-pengumuman" hidden class="guru-panel flex flex-col gap-gutter-md">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Pengumuman &amp; Riwayat Terkirim</h1>
              <p class="font-body text-body-sm text-text-secondary">Lihat pengumuman dari Admin TU, pengumuman kelas terkait, dan riwayat pengumuman yang Anda buat.</p>
            </div>
            <button type="button" data-view="buat-pengumuman" class="guru-nav-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer self-start">+ Buat Pengumuman</button>
          </div>

          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row gap-3">
            <input type="search" placeholder="Cari judul pengumuman..." class="flex-1 rounded-md border-border bg-background font-body text-body-sm">
            <select aria-label="Filter pengirim" class="rounded-md border-border bg-background font-body text-body-sm">
              <option>Semua Pengirim</option>
              <option>Admin Sekolah / TU</option>
              <option>Pengumuman Saya (Guru)</option>
              <option>Wali Kelas</option>
            </select>
            <input type="date" aria-label="Filter tanggal" class="rounded-md border-border bg-background font-body text-body-sm">
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <article class="bg-surface border-2 border-primary rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <span class="self-start px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Dari Admin TU • Belum Dibaca</span>
              <h2 class="font-headline text-title-md text-text-primary">Batas Akhir Input Nilai Rapor: 24 Des 2026</h2>
              <p class="font-body text-body-sm text-text-secondary">Mohon seluruh guru mata pelajaran menuntaskan nilai akhir sebelum tanggal 24 Des pukul 16:00 WIB.</p>
              <button type="button" data-toast-msg="Pengumuman ditandai sudah dibaca" class="toast-trigger self-start px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Tandai Sudah Dibaca</button>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <span class="self-start px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terkirim oleh Anda • X IPA 1, X IPA 3</span>
              <h2 class="font-headline text-title-md text-text-primary">Remedial Matematika Wajib Bab Matriks</h2>
              <p class="font-body text-body-sm text-text-secondary">Dibaca oleh 58 dari 71 siswa target (81,7%).</p>
            </article>
          </div>
        </div>

        <!-- VIEW 3: BUAT PENGUMUMAN (TERBATAS KELAS MENGAJAR) -->
        <div id="view-buat-pengumuman" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div>
            <h1 class="font-headline text-headline-md text-text-primary">Buat Pengumuman Guru</h1>
            <p class="font-body text-body-sm text-text-secondary">Anda hanya dapat memilih kelas yang Anda ajar (X IPA 1, X IPA 3, XI IPA 2). Pengiriman ke seluruh sekolah hanya tersedia untuk Admin Sekolah / TU.</p>
          </div>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Judul Pengumuman</span>
            <input type="text" placeholder="Contoh: Tugas Persiapan UAS Matematika" class="rounded-md border-border font-body text-body-sm">
          </label>
          <div class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Pilih Kelas Target (Kelas Mengajar Anda)</span>
            <div class="flex flex-wrap gap-2">
              <label class="flex items-center gap-2 px-3 py-2 rounded-lg border border-primary bg-primary-soft text-body-sm cursor-pointer"><input type="checkbox" checked class="rounded text-primary"> <span>X IPA 1</span></label>
              <label class="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-body-sm cursor-pointer"><input type="checkbox" class="rounded text-primary"> <span>X IPA 3</span></label>
              <label class="flex items-center gap-2 px-3 py-2 rounded-lg border border-primary bg-primary-soft text-body-sm cursor-pointer"><input type="checkbox" checked class="rounded text-primary"> <span>XI IPA 2 (Perwalian)</span></label>
            </div>
          </div>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Isi Pengumuman</span>
            <textarea rows="4" class="rounded-md border-border font-body text-body-sm" placeholder="Tulis pesan untuk siswa..."></textarea>
          </label>
          <div class="flex justify-end gap-2">
            <button type="button" data-toast-msg="Pengumuman disimpan sebagai Draft" class="toast-trigger px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">Simpan Draft</button>
            <button type="button" data-toast-msg="Pengumuman berhasil dikirim ke kelas terpilih" class="toast-trigger px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Terbitkan ke Kelas</button>
          </div>
        </div>

        <!-- WALI KELAS VIEWS (F) -->
        <div id="view-wk-ringkasan" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <h1 class="font-headline text-headline-md text-text-primary">Ringkasan Kelas Perwalian — XI IPA 2</h1>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-lg bg-surface-subtle border border-border"><span class="font-label text-label-sm text-on-surface-subtle">Jumlah Siswa</span><p class="font-headline text-headline-md tabular-nums">34 Siswa</p></div>
            <div class="p-4 rounded-lg bg-success-soft text-on-success-soft"><span class="font-label text-label-sm">Rata-Rata Kehadiran</span><p class="font-headline text-headline-md tabular-nums">97,1%</p></div>
            <div class="p-4 rounded-lg bg-primary-soft text-on-primary-soft"><span class="font-label text-label-sm">Kesiapan Rapor</span><p class="font-headline text-headline-md tabular-nums">32 / 34</p></div>
          </div>
        </div>

        <div id="view-wk-absensi" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h1 class="font-headline text-headline-md text-text-primary">Rekap Absensi Kelas XI IPA 2</h1>
          <p class="font-body text-body-sm text-text-secondary">Desember 2026 • 1 siswa izin hari ini (Nadia Putri Pratama — Izin Lomba).</p>
        </div>

        <div id="view-wk-nilai" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h1 class="font-headline text-headline-md text-text-primary">Rekap Nilai &amp; Leger Kelas XI IPA 2</h1>
          <p class="font-body text-body-sm text-text-secondary">Rata-rata kelas sementara: 86,8 • Seluruh nilai wajib telah masuk.</p>
        </div>

        <div id="view-wk-rapor" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h1 class="font-headline text-headline-md text-text-primary">Rapor Siswa XI IPA 2</h1>
          <p class="font-body text-body-sm text-text-secondary">32 dari 34 rapor telah dilengkapi catatan wali kelas dan siap dicetak.</p>
        </div>

        <div id="view-wk-catatan" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
          <h1 class="font-headline text-headline-md text-text-primary">Catatan Siswa Perwalian XI IPA 2</h1>
          <p class="font-body text-body-sm text-text-secondary">Catat perkembangan akademik, prestasi, atau bimbingan siswa XI IPA 2.</p>
        </div>

        <div id="view-wk-pengumuman" hidden class="guru-panel bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="font-headline text-headline-md text-text-primary">Pengumuman Khusus Wali Kelas XI IPA 2</h1>
              <p class="font-body text-body-sm text-text-secondary">Target terkunci otomatis untuk seluruh siswa di kelas perwalian XI IPA 2.</p>
            </div>
            <span class="px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Target: XI IPA 2 (34 Siswa)</span>
          </div>
          <input type="text" value="Persiapan Pembagian Rapor &amp; Kehadiran Orang Tua XI IPA 2" class="rounded-md border-border font-body text-body-sm">
          <textarea rows="3" class="rounded-md border-border font-body text-body-sm">Mohon seluruh siswa XI IPA 2 menyampaikan undangan pengambilan rapor kepada orang tua/wali untuk hadir Sabtu, 26 Desember 2026 pukul 08:30 WIB di Ruang 204.</textarea>
          <button type="button" data-toast-msg="Pengumuman kelas XI IPA 2 berhasil diterbitkan" class="toast-trigger self-end px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">Kirim ke Siswa XI IPA 2</button>
        </div>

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

    function switchView(viewId) {
      document.querySelectorAll('.guru-panel').forEach(p => { p.hidden = p.id !== `view-${viewId}`; });
      document.querySelectorAll('.guru-nav-btn').forEach(b => {
        const active = b.dataset.view === viewId;
        b.classList.toggle('bg-primary', active);
        b.classList.toggle('text-on-primary', active);
        b.classList.toggle('text-border-strong', !active);
      });
      document.getElementById('bell-dropdown').hidden = true;
      closeSidebar();
    }
    document.querySelectorAll('.guru-nav-btn, .guru-nav-trigger').forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));

    const bellBtn = document.getElementById('bell-btn');
    const bellDrop = document.getElementById('bell-dropdown');
    bellBtn?.addEventListener('click', () => { bellDrop.hidden = !bellDrop.hidden; });
    document.getElementById('mark-all-read')?.addEventListener('click', () => {
      document.getElementById('bell-badge').hidden = true;
      showToast('Semua notifikasi guru ditandai sudah dibaca');
    });

    const toastEl = document.getElementById('toast-banner');
    const toastMsg = document.getElementById('toast-message');
    let timer;
    function showToast(msg) {
      toastMsg.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(() => { toastEl.hidden = true; }, 3000);
    }
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));
  </script>
  </div>
</template>
<script setup>
// Clean Vue SFC
</script>