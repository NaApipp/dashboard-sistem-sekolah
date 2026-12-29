<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <!-- Sidebar Guru & Wali Kelas -->
    <aside aria-label="Navigasi Guru dan Wali Kelas" class="hidden lg:flex w-64 min-h-[1024px] bg-secondary text-on-secondary flex-col justify-between border-r border-border/15 shrink-0" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex flex-col gap-gutter-md">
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
            <a href="../sims-guru-jadwal/SimsGuruJadwal.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
              <i data-lucide="calendar-days" class="w-4 h-4 shrink-0"></i><span>Jadwal Mengajar</span>
            </a>
            <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="user-check" class="w-4 h-4 shrink-0"></i><span>Absensi Mengajar</span>
            </a>
            <a href="../sims-guru-input-nilai/SimsGuruInputNilai.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="edit-3" class="w-4 h-4 shrink-0"></i><span>Input Nilai Mapel</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Wali Kelas (XI IPA 2)</span>
            <a href="../sims-walikelas-ringkasan/SimsWaliKelasRingkasan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="users" class="w-4 h-4 shrink-0"></i><span>Ringkasan Kelas</span>
            </a>
            <a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="award" class="w-4 h-4 shrink-0"></i><span>Rapor Siswa</span>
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
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3 flex items-center justify-between gap-4">
        <div>
          <h1 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Mingguan</h1>
          <p class="font-body text-label-sm text-on-surface-subtle">Ratna Dewi, S.Pd • Matematika Wajib &amp; Peminatan • TA 2026/2027</p>
        </div>
        <div class="flex items-center gap-2.5">
          <span class="px-3 py-1.5 rounded-lg bg-primary-soft text-on-primary-soft font-label text-label-sm">18 JP / Minggu</span>
          <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-md shadow-sm">
            Input Absensi Hari Ini
          </a>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-lg max-w-6xl w-full mx-auto">
        <!-- Weekly Grid -->
        <section aria-label="Jadwal Senin sampai Jumat" class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <!-- Senin -->
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-border">
              <h2 class="font-headline text-title-md text-text-primary">Senin</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">4 JP</span>
            </div>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">07:45 – 09:15</span>
              <p class="font-label text-label-md text-text-primary">XII IPA 1</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Peminatan • R.301</p>
            </article>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">10:45 – 12:15</span>
              <p class="font-label text-label-md text-text-primary">XI IPA 1</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Wajib • R.203</p>
            </article>
          </div>

          <!-- Selasa (Hari Ini) -->
          <div class="bg-surface border-2 border-primary rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-border">
              <h2 class="font-headline text-title-md text-primary">Selasa (Hari Ini)</h2>
              <span class="font-mono text-mono-sm text-primary">6 JP</span>
            </div>
            <article class="p-3 rounded-lg bg-success-soft border border-emerald-200 flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-success-soft">07:15 – 08:45 • Selesai</span>
              <p class="font-label text-label-md text-text-primary">X IPA 1</p>
              <p class="font-body text-label-sm text-on-success-soft">Matematika Wajib • R.201</p>
            </article>
            <article class="p-3 rounded-lg bg-primary-soft border border-primary flex flex-col gap-1.5">
              <span class="font-mono text-mono-sm text-on-primary-soft">09:00 – 10:30 • Aktif</span>
              <p class="font-label text-label-md text-text-primary">XI IPA 2</p>
              <p class="font-body text-label-sm text-on-primary-soft">Matematika Wajib • R.204</p>
              <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="mt-1 text-center py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm">Buka Absensi</a>
            </article>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">10:45 – 12:15</span>
              <p class="font-label text-label-md text-text-primary">X IPA 3</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Wajib • R.202</p>
            </article>
          </div>

          <!-- Rabu -->
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-border">
              <h2 class="font-headline text-title-md text-text-primary">Rabu</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">2 JP</span>
            </div>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">09:00 – 10:30</span>
              <p class="font-label text-label-md text-text-primary">XI IPA 2</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Peminatan • R.204</p>
            </article>
          </div>

          <!-- Kamis -->
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-border">
              <h2 class="font-headline text-title-md text-text-primary">Kamis</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">4 JP</span>
            </div>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">07:15 – 08:45</span>
              <p class="font-label text-label-md text-text-primary">XI IPA 2</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Peminatan • R.204</p>
            </article>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">09:00 – 10:30</span>
              <p class="font-label text-label-md text-text-primary">X IPA 1</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Wajib • R.201</p>
            </article>
          </div>

          <!-- Jumat -->
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between pb-2 border-b border-border">
              <h2 class="font-headline text-title-md text-text-primary">Jumat</h2>
              <span class="font-mono text-mono-sm text-on-surface-subtle">2 JP</span>
            </div>
            <article class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <span class="font-mono text-mono-sm text-on-surface-subtle">07:15 – 08:45</span>
              <p class="font-label text-label-md text-text-primary">XII IPA 1</p>
              <p class="font-body text-label-sm text-on-surface-subtle">Matematika Peminatan • R.301</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  </div>

  <script>
    lucide.createIcons();
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_jadwal_mengajar_mingguan_desktop
</script>
