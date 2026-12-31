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
              <h1 class="font-headline text-title-md text-text-primary truncate">Input &amp; Riwayat Catatan Siswa — XI IPA 2</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Rekam Prestasi, Konseling Akademik, &amp; Pembinaan Siswa</span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- Form Input Catatan Siswa -->
        <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <div class="pb-3 border-b border-border">
            <h2 class="font-headline text-title-lg text-text-primary">Tambah Catatan Siswa Baru</h2>
            <p class="font-body text-body-sm text-text-secondary">Catatan yang disimpan akan muncul pada riwayat bimbingan siswa dan dapat diteruskan ke Guru BK atau Orang Tua.</p>
          </div>

          <form id="catatan-form" class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Nama Siswa</span>
              <select id="cat-siswa" class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>Ahmad Fauzan</option>
                <option>Nadia Putri Pratama</option>
                <option>Rizky Ramadhan</option>
                <option>Siti Aisyah</option>
                <option>Dimas Pratama</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Kategori Catatan</span>
              <select id="cat-kategori" class="rounded-lg border-border bg-background font-body text-body-sm">
                <option>Prestasi &amp; Penghargaan</option>
                <option>Bimbingan Akademik</option>
                <option>Kedisiplinan &amp; Pembinaan</option>
                <option>Konseling / Kehadiran</option>
              </select>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Tanggal Kejadian / Catatan</span>
              <input type="date" value="2026-12-26" class="rounded-lg border-border bg-background font-body text-body-sm">
            </label>
            <label class="md:col-span-2 flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Uraian Catatan</span>
              <textarea id="cat-isi" rows="3" required placeholder="Tuliskan detail perkembangan, prestasi, atau hal yang perlu diperhatikan..." class="rounded-lg border-border bg-background font-body text-body-sm"></textarea>
            </label>
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-sm text-text-primary">Tindak Lanjut</span>
              <textarea rows="3" placeholder="Contoh: Apresiasi saat upacara / Hubungi orang tua" class="rounded-lg border-border bg-background font-body text-body-sm"></textarea>
            </label>
            <div class="md:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-1">
              <label class="inline-flex items-center gap-2 font-body text-body-sm text-text-secondary cursor-pointer">
                <input type="checkbox" checked class="rounded text-primary">
                <span>Kirim notifikasi ringkasan ke portal Orang Tua</span>
              </label>
              <button type="submit" class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
                <i data-lucide="plus-circle" class="w-4 h-4"></i><span>Simpan Catatan Siswa</span>
              </button>
            </div>
          </form>
        </section>

        <!-- Riwayat Catatan Siswa -->
        <section class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h2 class="font-headline text-title-lg text-text-primary">Riwayat Catatan Kelas XI IPA 2</h2>
            <span class="font-mono text-mono-sm text-text-secondary">3 Catatan Terbaru</span>
          </div>

          <div id="catatan-list" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Prestasi</span>
                <span class="font-mono text-mono-sm text-text-secondary">26 Des 2026</span>
              </div>
              <h3 class="font-headline text-title-md text-text-primary">Nadia Putri Pratama</h3>
              <p class="font-body text-body-sm text-text-secondary">Mewakili sekolah pada Olimpiade Matematika Tingkat Provinsi. Izin disetujui resmi oleh wali kelas &amp; TU.</p>
            </article>

            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Akademik</span>
                <span class="font-mono text-mono-sm text-text-secondary">22 Des 2026</span>
              </div>
              <h3 class="font-headline text-title-md text-text-primary">Ahmad Fauzan</h3>
              <p class="font-body text-body-sm text-text-secondary">Meraih nilai rata-rata tertinggi di kelas XI IPA 2 (91,4) dan aktif membimbing kelompok belajar Fisika.</p>
            </article>

            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <div class="flex items-center justify-between">
                <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Pembinaan</span>
                <span class="font-mono text-mono-sm text-text-secondary">19 Des 2026</span>
              </div>
              <h3 class="font-headline text-title-md text-text-primary">Dimas Pratama</h3>
              <p class="font-body text-body-sm text-text-secondary">Sudah dilakukan konseling ringan terkait keterlambatan pagi sebanyak 2 kali. Orang tua telah diinformasikan.</p>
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

    document.getElementById('catatan-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const siswa = document.getElementById('cat-siswa').value;
      const kat = document.getElementById('cat-kategori').value;
      const isi = document.getElementById('cat-isi').value.trim();
      if (!isi) return;
      const card = document.createElement('article');
      card.className = 'bg-surface border-2 border-primary rounded-xl p-gutter-md shadow-sm flex flex-col gap-2';
      card.innerHTML = `<div class="flex items-center justify-between"><span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">${kat}</span><span class="font-mono text-mono-sm text-text-secondary">Baru saja</span></div><h3 class="font-headline text-title-md text-text-primary">${siswa}</h3><p class="font-body text-body-sm text-text-secondary">${isi}</p>`;
      document.getElementById('catatan-list').prepend(card);
      document.getElementById('cat-isi').value = '';
      showToast(`Catatan untuk ${siswa} berhasil disimpan.`);
    });
  </script>
  </div>
</template>
<script setup>
// Clean Vue SFC
</script>