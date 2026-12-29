<template>
  <div class="p-6 space-y-6">

  <div class="min-h-[884px] flex flex-col max-w-md mx-auto bg-background" data-stitch-vh="min-h-[884px]===min-h-screen">
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0"><i data-lucide="calendar-days" class="w-4 h-4"></i></div>
        <div class="min-w-0">
          <h1 class="font-headline text-title-md text-text-primary truncate">SMA Negeri 1 Nusantara</h1>
          <p class="font-body text-label-sm text-text-secondary truncate">/jadwal-sekolah • TA 2026/2027</p>
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">Resmi</span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Search & Class/Teacher Selector -->
      <div class="bg-surface border border-border rounded-xl p-3 shadow-sm flex flex-col gap-2.5">
        <div class="relative"><i data-lucide="search" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2"></i><input type="text" placeholder="Cari kode guru (GR001) atau nama..." class="w-full pl-9 rounded-md border-border text-body-sm"></div>
        <div class="grid grid-cols-2 gap-2">
          <select aria-label="Pilih Kelas" class="rounded-md border-border text-label-sm"><option>XI IPA 2</option><option>X IPA 1</option></select>
          <select aria-label="Pilih Guru" class="rounded-md border-border text-label-sm"><option>Semua Guru</option><option>GR004 — Ratna Dewi</option></select>
        </div>
      </div>

      <!-- Day Selector Pills -->
      <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button type="button" class="px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm shrink-0">Senin</button>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary font-label text-label-sm shrink-0">Selasa</button>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary font-label text-label-sm shrink-0">Rabu</button>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary font-label text-label-sm shrink-0">Kamis</button>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary font-label text-label-sm shrink-0">Jumat</button>
        <button type="button" class="px-3 py-1.5 rounded-full bg-surface border border-border text-text-secondary font-label text-label-sm shrink-0">Sabtu</button>
      </div>

      <!-- Period Cards -->
      <div class="flex flex-col gap-2.5">
        <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span class="font-mono text-mono-sm text-primary">07:00 – 08:30 • Jam 1–2</span>
            <h2 class="font-headline text-title-md text-text-primary mt-0.5">Matematika Wajib</h2>
            <p class="font-body text-body-sm text-text-secondary">Ratna Dewi, S.Pd. • Ruang 204</p>
          </div>
          <span class="px-2 py-1 rounded-md bg-primary-soft text-on-primary-soft font-mono text-mono-sm shrink-0">GR004</span>
        </article>

        <div class="px-3.5 py-2 rounded-lg bg-surface-subtle border border-border text-center font-label text-label-sm text-on-surface-subtle">
          08:30 – 09:00 • Istirahat Pagi
        </div>

        <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span class="font-mono text-mono-sm text-success">09:00 – 10:30 • Jam 3–4</span>
            <h2 class="font-headline text-title-md text-text-primary mt-0.5">Kimia Terapan</h2>
            <p class="font-body text-body-sm text-text-secondary">Budi Santoso, S.Pd. • Ruang 204</p>
          </div>
          <span class="px-2 py-1 rounded-md bg-success-soft text-on-success-soft font-mono text-mono-sm shrink-0">GR003</span>
        </article>

        <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span class="font-mono text-mono-sm text-on-accent-soft">10:30 – 12:00 • Jam 5–6</span>
            <h2 class="font-headline text-title-md text-text-primary mt-0.5">Bahasa Indonesia</h2>
            <p class="font-body text-body-sm text-text-secondary">Ahmad Fauzi, S.Pd. • Ruang 204</p>
          </div>
          <span class="px-2 py-1 rounded-md bg-accent-soft text-on-accent-soft font-mono text-mono-sm shrink-0">GR001</span>
        </article>
      </div>
    </main>
  </div>
  <script>if (window.lucide) lucide.createIcons();</script>



  </div>
</template>
<script setup>
// Generated from design sims_portal_publik_jadwal_sekolah_mobile
</script>
