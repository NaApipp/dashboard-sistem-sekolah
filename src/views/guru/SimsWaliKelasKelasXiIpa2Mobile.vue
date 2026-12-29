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
          <h1 class="font-headline text-title-md text-text-primary truncate leading-tight">Wali Kelas XI IPA 2</h1>
          <span class="font-body text-label-sm text-on-surface-subtle truncate">34 Siswa • Semester Ganjil</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-sm shrink-0">Perwalian</span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Summary KPI -->
      <section class="grid grid-cols-2 gap-3">
        <article class="bg-secondary text-on-secondary rounded-2xl p-4 shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-slate-300">Kehadiran Kelas</span>
          <span class="font-headline text-headline-lg text-on-secondary tabular-nums">97,1%</span>
          <span class="font-body text-label-sm text-accent">33 Hadir • 1 Izin</span>
        </article>
        <article class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-surface-subtle">Setoran Nilai Mapel</span>
          <span class="font-headline text-headline-lg text-primary tabular-nums">10 / 12</span>
          <span class="font-body text-label-sm text-on-warning-soft">2 Mapel Menunggu</span>
        </article>
      </section>

      <!-- Pengajuan Izin Cepat -->
      <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-md text-text-primary">Pengajuan Izin Siswa</h2>
          <span id="izin-badge" class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">2 Menunggu</span>
        </div>
        <div class="flex flex-col gap-2.5">
          <div class="p-3 rounded-xl bg-surface-subtle border border-border flex flex-col gap-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-label text-label-md text-text-primary truncate">Nadia Putri Pratama</p>
                <p class="font-body text-label-sm text-on-surface-subtle">Izin Lomba KIR Tingkat Kota • 27 Des 2026</p>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">Surat PDF</span>
            </div>
            <div class="flex items-center gap-2" data-izin-actions>
              <button type="button" onclick="handleIzin(this, true)" class="flex-1 py-1.5 rounded-lg bg-success text-on-primary font-label text-label-sm cursor-pointer">Setujui</button>
              <button type="button" onclick="handleIzin(this, false)" class="flex-1 py-1.5 rounded-lg bg-surface border border-border text-text-primary font-label text-label-sm cursor-pointer">Tolak</button>
            </div>
          </div>
          <div class="p-3 rounded-xl bg-surface-subtle border border-border flex flex-col gap-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="font-label text-label-md text-text-primary truncate">Bima Pratama</p>
                <p class="font-body text-label-sm text-on-surface-subtle">Sakit (Demam) • Surat Dokter Terlampir</p>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm shrink-0">Sakit</span>
            </div>
            <div class="flex items-center gap-2" data-izin-actions>
              <button type="button" onclick="handleIzin(this, true)" class="flex-1 py-1.5 rounded-lg bg-success text-on-primary font-label text-label-sm cursor-pointer">Setujui</button>
              <button type="button" onclick="handleIzin(this, false)" class="flex-1 py-1.5 rounded-lg bg-surface border border-border text-text-primary font-label text-label-sm cursor-pointer">Tolak</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Setoran Nilai Guru Mapel -->
      <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-md text-text-primary">Setoran Nilai Guru Mapel</h2>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">2 Belum</span>
        </div>
        <div class="flex flex-col gap-2">
          <div class="p-3 rounded-xl bg-warning-soft border border-amber-200 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="font-label text-label-md text-text-primary truncate">Kimia Peminatan</p>
              <p class="font-body text-label-sm text-on-warning-soft truncate">Drs. Agus Salim • Draf 80%</p>
            </div>
            <button type="button" onclick="remindTeacher(this)" class="px-2.5 py-1.5 rounded-lg bg-primary text-on-primary font-label text-label-sm shrink-0 cursor-pointer">Ingatkan</button>
          </div>
          <div class="p-3 rounded-xl bg-warning-soft border border-amber-200 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="font-label text-label-md text-text-primary truncate">PJOK</p>
              <p class="font-body text-label-sm text-on-warning-soft truncate">Rizky Pratama, S.Pd • Belum Input</p>
            </div>
            <button type="button" onclick="remindTeacher(this)" class="px-2.5 py-1.5 rounded-lg bg-primary text-on-primary font-label text-label-sm shrink-0 cursor-pointer">Ingatkan</button>
          </div>
          <div class="p-3 rounded-xl bg-surface-subtle border border-border flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="font-label text-label-md text-text-primary truncate">Matematika &amp; 9 Mapel Lain</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Sudah Final &amp; Masuk Leger</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">Final</span>
          </div>
        </div>
      </section>

      <!-- E-Rapor & Catatan Siswa Quick Card -->
      <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-md text-text-primary">E-Rapor &amp; Catatan Siswa</h2>
          <span class="font-mono text-mono-sm text-on-success-soft">32 / 34 Siap</span>
        </div>
        <p class="font-body text-body-sm text-on-surface-subtle">2 siswa membutuhkan catatan pembinaan wali kelas sebelum rapor diterbitkan.</p>
        <a href="../sims-guru-mobile/SimsGuruMobile.html" class="w-full py-2.5 rounded-lg bg-secondary text-on-secondary font-label text-label-md inline-flex items-center justify-center gap-2">
          <i data-lucide="megaphone" class="w-4 h-4"></i> Kirim Pengumuman ke XI IPA 2
        </a>
      </section>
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
      <a href="../sims-guru-nilai-mobile/SimsGuruNilaiMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="book-open" class="w-5 h-5"></i><span>Nilai</span>
      </a>
      <a href="../sims-guru-walikelas-mobile/SimsGuruWaliKelasMobile.html" class="flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm">
        <i data-lucide="users" class="w-5 h-5"></i><span>Wali</span>
      </a>
    </nav>
  </div>

  <script>
    lucide.createIcons();
    function remindTeacher(btn) {
      btn.textContent = 'Diingatkan ✓';
      btn.className = 'px-2.5 py-1.5 rounded-lg bg-success-soft text-on-success-soft font-label text-label-sm shrink-0';
    }
    let pendingIzin = 2;
    function handleIzin(btn, approved) {
      const box = btn.closest('[data-izin-actions]');
      if (!box) return;
      box.innerHTML = approved
        ? '<span class="w-full text-center py-1.5 rounded-lg bg-success-soft text-on-success-soft font-label text-label-sm">Disetujui &amp; Tersinkron ke Absensi ✓</span>'
        : '<span class="w-full text-center py-1.5 rounded-lg bg-red-50 border border-red-200 text-error font-label text-label-sm">Ditolak</span>';
      pendingIzin = Math.max(0, pendingIzin - 1);
      const badge = document.getElementById('izin-badge');
      if (badge) {
        badge.textContent = pendingIzin > 0 ? pendingIzin + ' Menunggu' : 'Selesai';
        if (pendingIzin === 0) badge.className = 'px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm';
      }
    }
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_wali_kelas_kelas_xi_ipa_2_mobile
</script>
