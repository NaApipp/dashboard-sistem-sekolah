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
          <h1 class="font-headline text-title-md text-text-primary truncate leading-tight">Absensi Mengajar</h1>
          <span class="font-body text-label-sm text-on-surface-subtle truncate">Sinkron Data Induk TU</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">TU Sync</span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Class & Session Selector -->
      <section class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label for="abs-kelas" class="block font-label text-label-sm text-on-surface-subtle mb-1">Kelas</label>
            <select id="abs-kelas" class="w-full rounded-lg border-border text-label-md font-label py-2">
              <option>XI IPA 2 (34 Siswa)</option>
              <option>X IPA 1 (36 Siswa)</option>
              <option>X IPA 3 (35 Siswa)</option>
            </select>
          </div>
          <div>
            <label for="abs-jam" class="block font-label text-label-sm text-on-surface-subtle mb-1">Jam Pelajaran</label>
            <select id="abs-jam" class="w-full rounded-lg border-border text-label-md font-label py-2">
              <option>Jam 3–4 (09:00)</option>
              <option>Jam 1–2 (07:15)</option>
              <option>Jam 5–6 (10:45)</option>
            </select>
          </div>
        </div>
        <button id="mob-mark-all" type="button" class="w-full py-2.5 rounded-lg bg-primary-soft text-on-primary-soft border border-primary/20 font-label text-label-md cursor-pointer">
          Tandai Semua Hadir (H)
        </button>
      </section>

      <!-- Verified Leave Info from TU -->
      <section class="bg-accent-soft border border-sky-200 rounded-xl p-3.5 flex items-start gap-2.5">
        <i data-lucide="info" class="w-4 h-4 text-on-accent-soft shrink-0 mt-0.5"></i>
        <p class="font-body text-label-sm text-on-accent-soft">
          <strong>1 siswa izin terverifikasi TU:</strong> Bagas Pratama (Izin Lomba Sains Nasional).
        </p>
      </section>

      <!-- Student Attendance List -->
      <section class="flex flex-col gap-2.5" aria-label="Daftar Presensi Siswa">
        <!-- Row 1 -->
        <article class="att-row bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-label text-label-md text-text-primary truncate">1. Ahmad Fauzan</p>
            <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084112201</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-status="H" class="att-btn w-9 h-9 rounded-lg bg-success text-on-primary font-label text-label-sm cursor-pointer">H</button>
            <button type="button" data-status="I" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">I</button>
            <button type="button" data-status="S" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">S</button>
            <button type="button" data-status="A" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">A</button>
          </div>
        </article>

        <!-- Row 2 -->
        <article class="att-row bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-label text-label-md text-text-primary truncate">2. Bagas Pratama</p>
            <span class="font-mono text-mono-sm text-on-accent-soft">Izin Terverifikasi TU</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-status="H" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">H</button>
            <button type="button" data-status="I" class="att-btn w-9 h-9 rounded-lg bg-accent text-on-accent font-label text-label-sm cursor-pointer">I</button>
            <button type="button" data-status="S" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">S</button>
            <button type="button" data-status="A" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">A</button>
          </div>
        </article>

        <!-- Row 3 -->
        <article class="att-row bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-label text-label-md text-text-primary truncate">3. Citra Lestari</p>
            <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084112203</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-status="H" class="att-btn w-9 h-9 rounded-lg bg-success text-on-primary font-label text-label-sm cursor-pointer">H</button>
            <button type="button" data-status="I" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">I</button>
            <button type="button" data-status="S" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">S</button>
            <button type="button" data-status="A" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">A</button>
          </div>
        </article>

        <!-- Row 4 -->
        <article class="att-row bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-label text-label-md text-text-primary truncate">4. Nadia Putri</p>
            <span class="font-mono text-mono-sm text-on-surface-subtle">NISN 0084921034</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-status="H" class="att-btn w-9 h-9 rounded-lg bg-success text-on-primary font-label text-label-sm cursor-pointer">H</button>
            <button type="button" data-status="I" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">I</button>
            <button type="button" data-status="S" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">S</button>
            <button type="button" data-status="A" class="att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer">A</button>
          </div>
        </article>
      </section>

      <!-- Save Button -->
      <button id="save-att-btn" type="button" class="w-full py-3 rounded-xl bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer">
        Simpan &amp; Sinkron ke TU &amp; Wali Kelas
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
      <a href="../sims-guru-absensi-mobile/SimsGuruAbsensiMobile.html" class="flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm">
        <i data-lucide="calendar-check" class="w-5 h-5"></i><span>Absensi</span>
      </a>
      <a href="../sims-guru-nilai-mobile/SimsGuruNilaiMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="book-open" class="w-5 h-5"></i><span>Nilai</span>
      </a>
      <a href="../sims-guru-walikelas-mobile/SimsGuruWaliKelasMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="users" class="w-5 h-5"></i><span>Wali</span>
      </a>
    </nav>
  </div>

  <script>
    lucide.createIcons();
    const styles = {
      H: 'bg-success text-on-primary',
      I: 'bg-accent text-on-accent',
      S: 'bg-warning text-on-primary',
      A: 'bg-error text-on-error'
    };
    document.querySelectorAll('.att-row').forEach(row => {
      const btns = row.querySelectorAll('.att-btn');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.className = 'att-btn w-9 h-9 rounded-lg bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer');
          btn.className = 'att-btn w-9 h-9 rounded-lg font-label text-label-sm cursor-pointer ' + styles[btn.dataset.status];
        });
      });
    });
    document.getElementById('mob-mark-all')?.addEventListener('click', () => {
      document.querySelectorAll('.att-row').forEach(r => r.querySelector('[data-status="H"]')?.click());
    });
    document.getElementById('save-att-btn')?.addEventListener('click', (e) => {
      e.target.textContent = 'Absensi Tersimpan & Tersinkron ✓';
      e.target.classList.replace('bg-primary', 'bg-success');
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_absensi_mengajar_mobile
</script>
