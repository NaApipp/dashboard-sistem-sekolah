<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[884px] flex flex-col bg-background pb-24" data-stitch-vh="min-h-[884px]===min-h-screen">
    <!-- Sticky Mobile Topbar -->
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <div class="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 font-headline text-label-lg shadow-sm">
          RW
        </div>
        <div class="min-w-0 flex flex-col">
          <span class="font-headline text-title-md text-text-primary truncate leading-tight">Rina Wulandari, S.Kom</span>
          <span class="font-body text-label-sm text-on-surface-subtle truncate">Admin Sekolah / TU • SMAN 1 Nusantara</span>
        </div>
      </div>
      <button id="tu-bell-btn" type="button" aria-label="Notifikasi" class="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-surface-subtle border border-border text-text-primary cursor-pointer shrink-0">
        <i data-lucide="bell" class="w-5 h-5"></i>
        <span class="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-error text-on-error font-mono text-mono-sm flex items-center justify-center tabular-nums">4</span>
      </button>
    </header>

    <!-- Notification Drawer -->
    <section id="tu-notif-panel" hidden aria-label="Notifikasi Admin TU" class="bg-surface border-b border-border p-4 flex flex-col gap-2.5 shadow-md">
      <div class="flex items-center justify-between">
        <span class="font-headline text-title-md text-text-primary">Prioritas Hari Ini (4)</span>
        <button id="tu-close-notif" type="button" class="font-label text-label-sm text-primary cursor-pointer">Tutup</button>
      </div>
      <div class="p-3 rounded-xl bg-warning-soft border border-amber-200 flex flex-col gap-1">
        <span class="font-label text-label-sm text-on-warning-soft">Mutasi Masuk • Hari Ini 15:00</span>
        <p class="font-label text-label-md text-text-primary">3 berkas siswa baru menunggu verifikasi TU</p>
      </div>
    </section>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- ==================== TAB 1: RINGKASAN ==================== -->
      <div id="tu-tab-ringkasan" class="tu-panel flex flex-col gap-4">
        <!-- Active Term Banner -->
        <section class="bg-secondary text-on-secondary rounded-2xl p-4 shadow-md flex flex-col gap-2.5">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-full bg-slate-800 text-accent font-label text-label-sm border border-slate-700">TA 2026/2027 • Ganjil</span>
            <span class="font-mono text-mono-sm text-slate-300">22 Des 2026</span>
          </div>
          <div>
            <h1 class="font-headline text-title-lg text-on-secondary">Pusat Kendali Admin TU</h1>
            <p class="font-body text-body-sm text-slate-300">39 dari 42 kelas telah merekap absensi hari ini.</p>
          </div>
        </section>

        <!-- 2x2 KPI Grid -->
        <section aria-label="Statistik Sekolah" class="grid grid-cols-2 gap-3">
          <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="font-label text-label-sm text-on-surface-subtle">Siswa Aktif</span>
              <i data-lucide="users" class="w-4 h-4 text-primary"></i>
            </div>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">1.428</span>
            <span class="font-body text-label-sm text-on-success-soft">42 Rombel</span>
          </article>
          <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="font-label text-label-sm text-on-surface-subtle">Guru &amp; Staf</span>
              <i data-lucide="graduation-cap" class="w-4 h-4 text-primary"></i>
            </div>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">94</span>
            <span class="font-body text-label-sm text-on-surface-subtle">78 Guru • 16 TU</span>
          </article>
          <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="font-label text-label-sm text-on-surface-subtle">Kehadiran</span>
              <i data-lucide="calendar-check" class="w-4 h-4 text-success"></i>
            </div>
            <span class="font-headline text-headline-md text-success tabular-nums">96,4%</span>
            <span class="font-body text-label-sm text-on-surface-subtle">+0,8% hari ini</span>
          </article>
          <article class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex flex-col gap-1">
            <div class="flex items-center justify-between">
              <span class="font-label text-label-sm text-on-surface-subtle">Pengumuman</span>
              <i data-lucide="megaphone" class="w-4 h-4 text-warning"></i>
            </div>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">6</span>
            <span class="font-body text-label-sm text-on-surface-subtle">2 Terjadwal</span>
          </article>
        </section>

        <!-- Antrean Tugas Operasional -->
        <section class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h2 class="font-headline text-title-md text-text-primary">Antrean Tugas Operasional</h2>
            <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm whitespace-nowrap shrink-0">4 Prioritas</span>
          </div>
          <div class="flex flex-col gap-2.5">
            <div class="p-3 rounded-xl bg-warning-soft border border-amber-200 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="font-label text-label-md text-text-primary truncate">Verifikasi Mutasi Masuk (3 Siswa)</p>
                <p class="font-body text-label-sm text-on-warning-soft">X IPA 2 &amp; XI IPS 1 • Batas 15:00</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-surface text-text-primary font-label text-label-sm whitespace-nowrap shrink-0">Proses</span>
            </div>
            <div class="p-3 rounded-xl bg-surface-subtle border border-border flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="font-label text-label-md text-text-primary truncate">Publikasi Revisi Jadwal Lab</p>
                <p class="font-body text-label-sm text-on-surface-subtle">0 bentrok terdeteksi • Siap terbit</p>
              </div>
              <button type="button" onclick="switchTuTab(&#39;jadwal&#39;)" class="px-2.5 py-1 rounded-lg bg-primary text-on-primary font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer">Buka</button>
            </div>
            <div class="p-3 rounded-xl bg-surface-subtle border border-border flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="font-label text-label-md text-text-primary truncate">Finalisasi Leger Nilai XII</p>
                <p class="font-body text-label-sm text-on-surface-subtle">Progres input guru 97,6%</p>
              </div>
              <span class="px-2.5 py-1 rounded-lg bg-success-soft text-on-success-soft font-label text-label-sm whitespace-nowrap shrink-0">Siap</span>
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== TAB 2: DATA INDUK ==================== -->
      <div id="tu-tab-data" class="tu-panel hidden flex flex-col gap-3">
        <h1 class="font-headline text-title-lg text-text-primary">Data Induk Sekolah</h1>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center"><i data-lucide="users" class="w-5 h-5"></i></div>
            <div><p class="font-label text-label-md text-text-primary">Data Siswa</p><p class="font-body text-label-sm text-on-surface-subtle">1.428 siswa aktif</p></div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-on-surface-subtle"></i>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-accent-soft text-on-accent-soft flex items-center justify-center"><i data-lucide="graduation-cap" class="w-5 h-5"></i></div>
            <div><p class="font-label text-label-md text-text-primary">Guru &amp; Staf</p><p class="font-body text-label-sm text-on-surface-subtle">94 tenaga pendidik &amp; TU</p></div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-on-surface-subtle"></i>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-success-soft text-on-success-soft flex items-center justify-center"><i data-lucide="school" class="w-5 h-5"></i></div>
            <div><p class="font-label text-label-md text-text-primary">Kelas &amp; Rombel</p><p class="font-body text-label-sm text-on-surface-subtle">42 rombongan belajar</p></div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-on-surface-subtle"></i>
        </article>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-surface-subtle text-on-surface-subtle flex items-center justify-center"><i data-lucide="book-marked" class="w-5 h-5"></i></div>
            <div><p class="font-label text-label-md text-text-primary">Mata Pelajaran &amp; Tahun Ajaran</p><p class="font-body text-label-sm text-on-surface-subtle">Kurikulum Merdeka • 2026/2027</p></div>
          </div>
          <i data-lucide="chevron-right" class="w-4 h-4 text-on-surface-subtle"></i>
        </article>
      </div>

      <!-- ==================== TAB 3: JADWAL ==================== -->
      <div id="tu-tab-jadwal" class="tu-panel hidden flex flex-col gap-3">
        <h1 class="font-headline text-title-lg text-text-primary">Penjadwalan &amp; Publikasi</h1>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">0 Bentrok</span>
            <span class="font-mono text-mono-sm text-on-surface-subtle">42 Kelas</span>
          </div>
          <p class="font-label text-label-md text-text-primary">Jadwal Semester Ganjil TA 2026/2027</p>
          <p class="font-body text-body-sm text-on-surface-subtle">Seluruh kode guru, jam pelajaran, dan ruang kelas sudah terdistribusi tanpa konflik.</p>
        </article>
      </div>

      <!-- ==================== TAB 4: INFO ==================== -->
      <div id="tu-tab-info" class="tu-panel hidden flex flex-col gap-3">
        <h1 class="font-headline text-title-lg text-text-primary">Pengumuman Terpusat</h1>
        <article class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
            <span class="font-mono text-mono-sm text-on-surface-subtle">Dibaca 91,2%</span>
          </div>
          <p class="font-label text-label-md text-text-primary">Jadwal Pembagian Rapor Semester Ganjil</p>
          <p class="font-body text-body-sm text-on-surface-subtle">Target: Seluruh Siswa &amp; Guru • 26 Des 2026</p>
        </article>
      </div>

      <!-- ==================== TAB 5: PROFIL ==================== -->
      <div id="tu-tab-profil" class="tu-panel hidden flex flex-col gap-4">
        <section class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex items-center gap-3.5">
          <div class="w-14 h-14 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline text-title-lg shrink-0">RW</div>
          <div class="min-w-0">
            <h1 class="font-headline text-title-lg text-text-primary truncate">Rina Wulandari, S.Kom</h1>
            <p class="font-body text-body-sm text-on-surface-subtle">Admin Sekolah / TU</p>
          </div>
        </section>
        <a href="../sims-authentication/SimsAuthentication.html" class="w-full py-3 px-4 rounded-xl border border-border bg-surface text-error font-label text-label-lg flex items-center justify-center gap-2 shadow-sm">
          <i data-lucide="log-out" class="w-4 h-4"></i><span>Keluar dari Sesi</span>
        </a>
      </div>
    </main>

    <!-- Fixed Mobile Bottom Navigation -->
    <nav aria-label="Navigasi Admin TU Mobile" class="fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border grid grid-cols-5 py-2 shadow-lg">
      <button type="button" data-tab="ringkasan" onclick="switchTuTab(&#39;ringkasan&#39;)" class="tu-nav flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm cursor-pointer">
        <i data-lucide="layout-dashboard" class="w-5 h-5"></i><span>Ringkasan</span>
      </button>
      <button type="button" data-tab="data" onclick="switchTuTab(&#39;data&#39;)" class="tu-nav flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm cursor-pointer">
        <i data-lucide="users" class="w-5 h-5"></i><span>Data</span>
      </button>
      <button type="button" data-tab="jadwal" onclick="switchTuTab(&#39;jadwal&#39;)" class="tu-nav flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm cursor-pointer">
        <i data-lucide="calendar-days" class="w-5 h-5"></i><span>Jadwal</span>
      </button>
      <button type="button" data-tab="info" onclick="switchTuTab(&#39;info&#39;)" class="tu-nav flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm cursor-pointer">
        <i data-lucide="megaphone" class="w-5 h-5"></i><span>Info</span>
      </button>
      <button type="button" data-tab="profil" onclick="switchTuTab(&#39;profil&#39;)" class="tu-nav flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm cursor-pointer">
        <i data-lucide="user" class="w-5 h-5"></i><span>Profil</span>
      </button>
    </nav>
  </div>

  <script>
    function switchTuTab(tabKey) {
      document.querySelectorAll('.tu-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('tu-tab-' + tabKey).classList.remove('hidden');
      document.querySelectorAll('.tu-nav').forEach(btn => {
        const active = btn.dataset.tab === tabKey;
        btn.className = active
          ? 'tu-nav flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm cursor-pointer'
          : 'tu-nav flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm cursor-pointer';
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    document.getElementById('tu-bell-btn')?.addEventListener('click', () => {
      const p = document.getElementById('tu-notif-panel');
      p.hidden = !p.hidden;
    });
    document.getElementById('tu-close-notif')?.addEventListener('click', () => {
      document.getElementById('tu-notif-panel').hidden = true;
    });
    lucide.createIcons();
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_admin_sekolah_tu_dasbor_mobile_hp
</script>
