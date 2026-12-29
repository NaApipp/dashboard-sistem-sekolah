<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[884px] flex flex-col bg-background pb-24" data-stitch-vh="min-h-[884px]===min-h-screen">
    <!-- Sticky Mobile Topbar -->
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <a href="../sims-dashboard-teacher/SimsDashboardTeacher.html" aria-label="Kembali ke Beranda" class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-surface-subtle border border-border text-text-primary shrink-0">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
        </a>
        <div class="min-w-0 flex flex-col">
          <h1 class="font-headline text-title-md text-text-primary truncate leading-tight">Input Nilai Mapel</h1>
          <span class="font-body text-label-sm text-on-surface-subtle truncate">Matematika Wajib • KKM 75</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm shrink-0">Draf</span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Class Switcher -->
      <section class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-2.5">
        <label for="nilai-kelas" class="font-label text-label-sm text-on-surface-subtle">Pilih Kelas Diajar</label>
        <select id="nilai-kelas" class="w-full rounded-lg border-border text-label-md font-label py-2">
          <option>XI IPA 2 — Matematika Wajib (34 Siswa)</option>
          <option>X IPA 1 — Matematika Wajib (36 Siswa)</option>
          <option>X IPA 3 — Matematika Wajib (35 Siswa)</option>
        </select>
      </section>

      <!-- Student Grade Cards -->
      <section class="flex flex-col gap-3" aria-label="Daftar Input Nilai">
        <!-- Student 1 -->
        <article class="grade-card bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-md text-text-primary">Nadia Putri</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084921034</span>
            </div>
            <span class="final-badge px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm tabular-nums">Akhir: 91.0</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UH (40%)</label>
              <input type="number" min="0" max="100" value="90" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UTS (30%)</label>
              <input type="number" min="0" max="100" value="92" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UAS (30%)</label>
              <input type="number" min="0" max="100" value="91" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
          </div>
        </article>

        <!-- Student 2 -->
        <article class="grade-card bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-md text-text-primary">Ahmad Fauzan</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084112201</span>
            </div>
            <span class="final-badge px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm tabular-nums">Akhir: 84.5</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UH (40%)</label>
              <input type="number" min="0" max="100" value="85" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UTS (30%)</label>
              <input type="number" min="0" max="100" value="84" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UAS (30%)</label>
              <input type="number" min="0" max="100" value="84" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
          </div>
        </article>

        <!-- Student 3 (Below KKM example) -->
        <article class="grade-card bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-md text-text-primary">Dimas Anggara</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084112214</span>
            </div>
            <span class="final-badge px-2.5 py-1 rounded-full bg-warning-soft text-on-warning-soft font-mono text-mono-sm tabular-nums">Akhir: 72.0</span>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UH (40%)</label>
              <input type="number" min="0" max="100" value="72" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UTS (30%)</label>
              <input type="number" min="0" max="100" value="70" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
            <div>
              <label class="block font-label text-label-sm text-on-surface-subtle mb-1">UAS (30%)</label>
              <input type="number" min="0" max="100" value="74" class="g-in w-full rounded-lg border-border font-mono text-mono-sm py-1.5 text-center">
            </div>
          </div>
        </article>
      </section>

      <!-- Finalize CTA -->
      <button id="send-grades-btn" type="button" class="w-full py-3 rounded-xl bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer">
        Finalisasi &amp; Kirim ke Wali Kelas
      </button>
    </main>

    <!-- Bottom Navigation -->
    <nav aria-label="Navigasi Guru Mobile" class="fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border grid grid-cols-5 py-2 px-1">
      <a href="../sims-dashboard-teacher/SimsDashboardTeacher.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="layout-dashboard" class="w-5 h-5"></i><span>Beranda</span>
      </a>
      <a href="../sims-guru-jadwal-mobile/SimsGuruJadwalMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="calendar-days" class="w-5 h-5"></i><span>Jadwal</span>
      </a>
      <a href="../sims-guru-absensi-mobile/SimsGuruAbsensiMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="calendar-check" class="w-5 h-5"></i><span>Absensi</span>
      </a>
      <a href="../sims-guru-nilai-mobile/SimsGuruNilaiMobile.html" class="flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm">
        <i data-lucide="book-open" class="w-5 h-5"></i><span>Nilai</span>
      </a>
      <a href="../sims-guru-walikelas-mobile/SimsGuruWaliKelasMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="users" class="w-5 h-5"></i><span>Wali</span>
      </a>
    </nav>
  </div>

  <script>
    lucide.createIcons();
    document.querySelectorAll('.grade-card').forEach(card => {
      const inputs = card.querySelectorAll('.g-in');
      const badge = card.querySelector('.final-badge');
      const recalc = () => {
        const uh = Number(inputs[0].value || 0);
        const uts = Number(inputs[1].value || 0);
        const uas = Number(inputs[2].value || 0);
        const fin = (uh * 0.4 + uts * 0.3 + uas * 0.3).toFixed(1);
        badge.textContent = 'Akhir: ' + fin;
        badge.className = Number(fin) < 75
          ? 'final-badge px-2.5 py-1 rounded-full bg-warning-soft text-on-warning-soft font-mono text-mono-sm tabular-nums'
          : 'final-badge px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm tabular-nums';
      };
      inputs.forEach(i => i.addEventListener('input', recalc));
    });
    document.getElementById('send-grades-btn')?.addEventListener('click', (e) => {
      e.target.textContent = 'Terkirim ke Leger Wali Kelas ✓';
      e.target.classList.replace('bg-primary', 'bg-success');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_input_nilai_mapel_mobile
</script>
