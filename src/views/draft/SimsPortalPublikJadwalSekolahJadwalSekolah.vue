<template>
  <div class="p-6 space-y-6">

  <!-- Public Header (No Login Required) -->
  <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-gutter-md lg:px-gutter-xl py-3">
    <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="flex items-center gap-gutter-sm">
        <div class="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0"><i data-lucide="calendar-days" class="w-5 h-5"></i></div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="font-headline text-title-lg text-text-primary">SMA Negeri 1 Nusantara</h1>
            <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Jadwal Resmi • Dipublikasikan</span>
          </div>
          <p class="font-body text-body-sm text-text-secondary">Portal Jadwal Publik (<span class="font-mono">/jadwal-sekolah</span>) • TA 2026/2027 • Semester Ganjil</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" data-toast-msg="Menyiapkan tampilan cetak jadwal..." class="toast-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer"><i data-lucide="printer" class="w-4 h-4"></i><span>Cetak</span></button>
        <button type="button" data-toast-msg="Mengunduh Jadwal_SMAN1_2026.pdf" class="toast-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer"><i data-lucide="download" class="w-4 h-4"></i><span>Unduh PDF</span></button>
        <button type="button" data-toast-msg="Tautan /jadwal-sekolah disalin ke clipboard" class="toast-trigger inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"><i data-lucide="share-2" class="w-4 h-4"></i><span>Bagikan</span></button>
      </div>
    </div>
  </header>

  <main class="max-w-7xl mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
    <!-- Public Filter & Search Bar -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="inline-flex rounded-lg bg-surface-subtle p-1 border border-border gap-1">
          <button type="button" data-pub="kelas" class="pub-tab px-3 py-1.5 rounded-md bg-surface text-text-primary shadow-sm font-label text-label-sm cursor-pointer">Jadwal Per Kelas</button>
          <button type="button" data-pub="guru" class="pub-tab px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Jadwal Guru</button>
          <button type="button" data-pub="semua" class="pub-tab px-3 py-1.5 rounded-md text-on-surface-subtle font-label text-label-sm cursor-pointer">Semua Kelas</button>
        </div>
        <span class="font-body text-body-sm text-text-secondary">Akses terbuka untuk siswa, orang tua, dan guru tanpa login.</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="relative"><i data-lucide="search" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2"></i><input type="text" placeholder="Cari kode guru (GR001) atau nama..." class="w-full pl-9 rounded-md border-border text-body-sm"></div>
        <select aria-label="Pilih Kelas" class="rounded-md border-border text-body-sm"><option>Kelas XI IPA 2</option><option>Kelas X IPA 1</option><option>Kelas XII IPS 1</option></select>
        <select aria-label="Pilih Guru" class="rounded-md border-border text-body-sm"><option>Semua Guru</option><option>GR001 — Ahmad Fauzi, S.Pd.</option><option>GR002 — Siti Aminah, S.Pd.</option><option>GR004 — Ratna Dewi, S.Pd.</option></select>
        <select aria-label="Pilih Hari" class="rounded-md border-border text-body-sm"><option>Senin – Sabtu</option><option>Senin</option><option>Selasa</option></select>
      </div>
    </section>

    <!-- Public Timetable Grid -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-4 py-3 border-b border-border bg-surface-subtle flex items-center justify-between">
        <h2 id="pub-title" class="font-headline text-title-md text-text-primary">Jadwal Kelas XI IPA 2 • Wali Kelas: Ratna Dewi, S.Pd. (GR004)</h2>
        <span class="font-mono text-mono-sm text-on-surface-subtle">Ruang 204</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Jam / Waktu</th>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Senin</th>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Selasa</th>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Rabu</th>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Kamis</th>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Jumat</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr>
              <td class="px-3 py-3 bg-surface-subtle/50"><p class="font-label text-label-sm">Jam 1</p><p class="font-mono text-mono-sm text-text-secondary">07:00–07:45</p></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-primary-soft text-on-primary-soft"><p class="font-label">MTK Wajib</p><p class="font-mono text-mono-sm">GR004 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-accent-soft text-on-accent-soft"><p class="font-label">B. Indonesia</p><p class="font-mono text-mono-sm">GR001 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-success-soft text-on-success-soft"><p class="font-label">Fisika</p><p class="font-mono text-mono-sm">GR002 • Lab Fisika</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-primary-soft text-on-primary-soft"><p class="font-label">MTK Wajib</p><p class="font-mono text-mono-sm">GR004 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-success-soft text-on-success-soft"><p class="font-label">Kimia</p><p class="font-mono text-mono-sm">GR003 • R.204</p></div></td>
            </tr>
            <tr class="bg-surface-subtle">
              <td class="px-3 py-2"><p class="font-label text-label-sm text-on-surface-subtle">Istirahat</p><p class="font-mono text-mono-sm text-on-surface-subtle">08:30–09:00</p></td>
              <td colspan="5" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle">ISTIRAHAT PAGI</td>
            </tr>
            <tr>
              <td class="px-3 py-3 bg-surface-subtle/50"><p class="font-label text-label-sm">Jam 3</p><p class="font-mono text-mono-sm text-text-secondary">09:00–09:45</p></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-success-soft text-on-success-soft"><p class="font-label">Kimia</p><p class="font-mono text-mono-sm">GR003 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-accent-soft text-on-accent-soft"><p class="font-label">B. Inggris</p><p class="font-mono text-mono-sm">GR005 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-primary-soft text-on-primary-soft"><p class="font-label">MTK Peminatan</p><p class="font-mono text-mono-sm">GR004 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-accent-soft text-on-accent-soft"><p class="font-label">B. Inggris</p><p class="font-mono text-mono-sm">GR005 • R.204</p></div></td>
              <td class="px-3 py-3"><div class="p-2 rounded-lg bg-primary-soft text-on-primary-soft"><p class="font-label">MTK Wajib</p><p class="font-mono text-mono-sm">GR004 • R.204</p></div></td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Teacher Code Legend (Public) -->
    <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
      <h3 class="font-headline text-title-md text-text-primary mb-3">Daftar Kode Guru Pengajar</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-body text-body-sm">
        <div class="p-2.5 rounded-lg bg-surface-subtle"><span class="font-mono font-medium text-primary">GR001</span> — Ahmad Fauzi, S.Pd. (B. Indonesia)</div>
        <div class="p-2.5 rounded-lg bg-surface-subtle"><span class="font-mono font-medium text-primary">GR002</span> — Siti Aminah, S.Pd. (Fisika)</div>
        <div class="p-2.5 rounded-lg bg-surface-subtle"><span class="font-mono font-medium text-primary">GR003</span> — Budi Santoso, S.Pd. (Kimia)</div>
        <div class="p-2.5 rounded-lg bg-surface-subtle"><span class="font-mono font-medium text-primary">GR004</span> — Ratna Dewi, S.Pd. (Matematika)</div>
      </div>
    </article>
  </main>

  <div id="toast" hidden role="status" class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"><i data-lucide="check-circle-2" class="w-4 h-4 text-accent"></i><span id="toast-text">Tersimpan</span></div>
  <script>
    if (window.lucide) lucide.createIcons();
    const titles = { kelas: 'Jadwal Kelas XI IPA 2 • Wali Kelas: Ratna Dewi, S.Pd. (GR004)', guru: 'Jadwal Mengajar Guru: GR004 — Ratna Dewi, S.Pd.', semua: 'Jadwal Resmi Seluruh Kelas (42 Rombel)' };
    document.querySelectorAll('.pub-tab').forEach(t => t.addEventListener('click', () => {
      document.querySelectorAll('.pub-tab').forEach(b => { b.classList.remove('bg-surface', 'text-text-primary', 'shadow-sm'); b.classList.add('text-on-surface-subtle'); });
      t.classList.add('bg-surface', 'text-text-primary', 'shadow-sm'); t.classList.remove('text-on-surface-subtle');
      document.getElementById('pub-title').textContent = titles[t.dataset.pub];
    }));
    document.querySelectorAll('.toast-trigger').forEach(b => b.addEventListener('click', () => {
      const t = document.getElementById('toast'); document.getElementById('toast-text').textContent = b.dataset.toastMsg; t.hidden = false; setTimeout(() => { t.hidden = true; }, 2500);
    }));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_portal_publik_jadwal_sekolah_jadwal_sekolah
</script>
