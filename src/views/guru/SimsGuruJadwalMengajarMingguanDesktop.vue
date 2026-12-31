<template>
  <div class="p-6 space-y-6">
<div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <!-- Sidebar Guru & Wali Kelas -->
    

    <!-- Main Workspace -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3 flex items-center justify-between gap-4">
        <div>
          <h1 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Mingguan</h1>
          <p class="font-body text-label-sm text-on-surface-subtle">{{ auth.displayName }} • Matematika Wajib &amp; Peminatan • TA 2026/2027</p>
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
// Clean Vue SFC
</script>