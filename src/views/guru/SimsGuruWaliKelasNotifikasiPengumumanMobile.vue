<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[884px] flex flex-col bg-background pb-20" data-stitch-vh="min-h-[884px]===min-h-screen">
    <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 font-label text-label-sm">RD</div>
        <div class="min-w-0 flex flex-col">
          <span class="font-headline text-title-md text-text-primary truncate">Ibu Ratna Dewi</span>
          <span class="font-body text-label-sm text-text-secondary truncate">Matematika • Wali XI IPA 2</span>
        </div>
      </div>
      <button id="guru-mob-bell" type="button" aria-label="Notifikasi" class="relative inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface border border-border text-text-primary cursor-pointer shrink-0">
        <i data-lucide="bell" class="w-5 h-5"></i>
        <span class="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-error text-on-error font-mono text-mono-sm flex items-center justify-center tabular-nums">4</span>
      </button>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Notifikasi dari Admin TU -->
      <section class="bg-surface border border-primary/30 rounded-xl p-4 shadow-sm flex flex-col gap-2">
        <div class="flex items-center justify-between">
          <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Dari Admin TU • Baru</span>
          <span class="font-mono text-mono-sm text-text-secondary">08:00 WIB</span>
        </div>
        <h1 class="font-headline text-title-md text-text-primary">Batas Akhir Input Nilai Rapor: 24 Des 2026</h1>
        <p class="font-body text-body-sm text-text-secondary">Mohon finalisasi nilai UH, UTS, dan UAS sebelum pukul 16:00 WIB.</p>
      </section>

      <!-- Buat Pengumuman Cepat (Wali Kelas XI IPA 2) -->
      <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-md text-text-primary">Kirim Pengumuman Kelas</h2>
          <span class="px-2 py-0.5 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm">XI IPA 2</span>
        </div>
        <input type="text" placeholder="Judul pengumuman kelas..." class="rounded-md border-border font-body text-body-sm">
        <textarea rows="3" placeholder="Tulis pesan untuk siswa XI IPA 2..." class="rounded-md border-border font-body text-body-sm"></textarea>
        <button id="guru-mob-send" type="button" class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-md cursor-pointer">Terbitkan ke XI IPA 2</button>
      </section>

      <!-- Ringkasan Wali Kelas -->
      <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <span class="font-label text-label-sm text-text-secondary">Perwalian XI IPA 2</span>
          <p class="font-headline text-title-md text-text-primary">34 Siswa • Kehadiran 97,1%</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">32 Rapor Siap</span>
      </section>
    </main>

    <nav aria-label="Navigasi Guru Mobile" class="fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border grid grid-cols-5 py-2">
      <a href="#beranda" class="flex flex-col items-center gap-0.5 text-text-secondary font-label text-label-sm"><i data-lucide="home" class="w-4 h-4"></i><span>Beranda</span></a>
      <a href="#absensi" class="flex flex-col items-center gap-0.5 text-text-secondary font-label text-label-sm"><i data-lucide="calendar-check" class="w-4 h-4"></i><span>Absensi</span></a>
      <a href="#nilai" class="flex flex-col items-center gap-0.5 text-text-secondary font-label text-label-sm"><i data-lucide="book-open" class="w-4 h-4"></i><span>Nilai</span></a>
      <a href="#pengumuman" class="flex flex-col items-center gap-0.5 text-primary font-label text-label-sm"><i data-lucide="megaphone" class="w-4 h-4"></i><span>Info</span></a>
      <a href="#walikelas" class="flex flex-col items-center gap-0.5 text-text-secondary font-label text-label-sm"><i data-lucide="users" class="w-4 h-4"></i><span>Wali</span></a>
    </nav>
  </div>

  <script>
    lucide.createIcons();
    document.getElementById('guru-mob-send')?.addEventListener('click', (e) => {
      e.target.textContent = 'Terkirim ke XI IPA 2 ✓';
      e.target.classList.replace('bg-primary', 'bg-success');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_wali_kelas_notifikasi_pengumuman_mobile
</script>
