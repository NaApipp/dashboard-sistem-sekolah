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
              <h1 class="font-headline text-title-md text-text-primary truncate">Pengumuman Khusus Kelas — XI IPA 2</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Kirim Informasi Resmi ke Siswa &amp; Orang Tua Perwalian</span>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">Target: XI IPA 2 (34 Siswa)</span>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- Form Pengumuman Kelas -->
        <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <div class="pb-3 border-b border-border">
            <h2 class="font-headline text-title-lg text-text-primary">Buat Pengumuman Kelas XI IPA 2</h2>
            <p class="font-body text-body-sm text-text-secondary">Target terkunci otomatis untuk seluruh siswa dan akun orang tua/wali di kelas XI IPA 2.</p>
          </div>

          <form id="wk-pengumuman-form" class="flex flex-col gap-4">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label class="md:col-span-2 flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Judul Pengumuman</span>
                <input id="wk-judul" type="text" value="Persiapan Pembagian Rapor &amp; Kehadiran Orang Tua XI IPA 2" class="rounded-lg border-border bg-background font-body text-body-sm">
              </label>
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Prioritas</span>
                <select class="rounded-lg border-border bg-background font-body text-body-sm">
                  <option>Penting (Notifikasi Instan)</option>
                  <option>Informasi Umum Kelas</option>
                </select>
              </label>
            </div>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Isi Pengumuman</span>
              <textarea id="wk-isi" rows="4" class="rounded-lg border-border bg-background font-body text-body-sm">Mohon seluruh siswa XI IPA 2 menyampaikan undangan pengambilan rapor kepada orang tua/wali untuk hadir Sabtu, 26 Desember 2026 pukul 08:30 WIB di Ruang 204.</textarea>
            </label>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <label class="inline-flex items-center gap-2 font-body text-body-sm text-text-secondary cursor-pointer">
                <input type="checkbox" checked class="rounded text-primary">
                <span>Sertakan notifikasi ke Portal Orang Tua</span>
              </label>
              <button type="submit" class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
                <i data-lucide="send" class="w-4 h-4"></i><span>Kirim ke Siswa XI IPA 2</span>
              </button>
            </div>
          </form>
        </section>

        <!-- Riwayat Pengumuman Kelas -->
        <section class="flex flex-col gap-3">
          <h2 class="font-headline text-title-lg text-text-primary">Riwayat Pengumuman Kelas Terkirim</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terkirim • 31/34 Dibaca</span>
                <span class="font-mono text-mono-sm text-text-secondary">20 Des 2026</span>
              </div>
              <h3 class="font-headline text-title-md text-text-primary">Jadwal Piket Kebersihan Persiapan Classmeeting</h3>
              <p class="font-body text-body-sm text-text-secondary">Seluruh siswa XI IPA 2 dimohon membawa perlengkapan kebersihan sesuai pembagian regu.</p>
            </article>
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terkirim • 34/34 Dibaca</span>
                <span class="font-mono text-mono-sm text-text-secondary">14 Des 2026</span>
              </div>
              <h3 class="font-headline text-title-md text-text-primary">Pengumpulan Kartu Ujian &amp; Bebas Perpustakaan</h3>
              <p class="font-body text-body-sm text-text-secondary">Batas akhir verifikasi bebas pustaka sebelum pembagian rapor semester ganjil.</p>
            </article>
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

    document.getElementById('wk-pengumuman-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Pengumuman kelas XI IPA 2 berhasil diterbitkan ke 34 siswa.');
    });
  </script>
  </div>
</template>
<script setup>
// Clean Vue SFC
</script>