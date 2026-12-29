<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <div id="mobile-sidebar-backdrop" hidden class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"></div>

    <!-- Sidebar Guru & Wali Kelas -->
    <aside id="app-sidebar" aria-label="Navigasi Guru dan Wali Kelas" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-state-change ease-state-change shrink-0" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between">
            <button id="close-mobile-sidebar" type="button" aria-label="Tutup menu" class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary cursor-pointer">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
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
            <a href="../sims-guru-absensi/SimsGuruAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="user-check" class="w-4 h-4 shrink-0"></i><span>Absensi Mengajar</span>
            </a>
            <a href="../sims-guru-input-nilai/SimsGuruInputNilai.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
              <i data-lucide="edit-3" class="w-4 h-4 shrink-0"></i><span>Input Nilai Mapel</span>
            </a>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html#pengumuman" class="flex items-center justify-between px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <span class="flex items-center gap-gutter-sm"><i data-lucide="megaphone" class="w-4 h-4 shrink-0"></i><span>Pengumuman</span></span>
              <span class="px-2 py-0.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm tabular-nums">4</span>
            </a>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html#buat-pengumuman" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="file-plus" class="w-4 h-4 shrink-0"></i><span>Buat Pengumuman</span>
            </a>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Wali Kelas (XI IPA 2)</span>
            <a href="../sims-walikelas-ringkasan/SimsWaliKelasRingkasan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="users" class="w-4 h-4 shrink-0"></i><span>Ringkasan Kelas</span>
            </a>
            <a href="../sims-walikelas-absensi/SimsWaliKelasAbsensi.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="calendar-check" class="w-4 h-4 shrink-0"></i><span>Rekap Absensi</span>
            </a>
            <a href="../sims-walikelas-nilai/SimsWaliKelasNilai.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="book-open" class="w-4 h-4 shrink-0"></i><span>Rekap Nilai &amp; Leger</span>
            </a>
            <a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="award" class="w-4 h-4 shrink-0"></i><span>Rapor Siswa</span>
            </a>
            <a href="../sims-walikelas-catatan/SimsWaliKelasCatatan.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="clipboard-list" class="w-4 h-4 shrink-0"></i><span>Catatan Siswa</span>
            </a>
            <a href="../sims-walikelas-pengumuman/SimsWaliKelasPengumuman.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="send" class="w-4 h-4 shrink-0"></i><span>Pengumuman Kelas</span>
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
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3">
        <div class="flex flex-wrap items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button id="open-mobile-sidebar" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0">
              <i data-lucide="menu" class="w-4 h-4"></i>
            </button>
            <div class="flex flex-col min-w-0">
              <h1 class="font-headline text-title-md text-text-primary truncate">Input Nilai Mata Pelajaran — Matematika Wajib</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Nilai yang difinalisasi otomatis masuk ke Leger &amp; E-Rapor Wali Kelas masing-masing rombel</span>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-toast-msg="Mengimpor nilai dari template Excel..." class="toast-btn px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="file-spreadsheet" class="w-4 h-4 text-success"></i><span>Impor Excel</span>
            </button>
            <button id="btn-kirim-wali" type="button" class="px-3.5 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="send-horizontal" class="w-4 h-4"></i><span>Finalisasi &amp; Kirim ke Wali Kelas</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        <!-- Pilih Kelas Ajaran & Info Penilaian -->
        <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-label text-label-sm text-text-secondary mr-1">Kelas Ajaran Anda:</span>
              <button type="button" data-kelas="XI IPA 2" data-wali="Ratna Dewi, S.Pd (Anda)" data-status="Final Terkirim" class="kelas-tab px-3 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm cursor-pointer">XI IPA 2 (34 Siswa)</button>
              <button type="button" data-kelas="XI IPA 1" data-wali="Budi Santoso, M.Pd" data-status="Draft Tersimpan" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">XI IPA 1 (35 Siswa)</button>
              <button type="button" data-kelas="X MIPA 3" data-wali="Dra. Siti Aminah" data-status="Draft Tersimpan" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">X MIPA 3 (36 Siswa)</button>
              <button type="button" data-kelas="XII IPA 1" data-wali="Drs. Agus Salim" data-status="Belum Diisi" class="kelas-tab px-3 py-1.5 rounded-full bg-surface-subtle text-on-surface-subtle hover:bg-border/60 font-label text-label-sm cursor-pointer">XII IPA 1 (32 Siswa)</button>
            </div>
            <span id="status-kirim-pill" class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Status: Final Terkirim ke Wali Kelas</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-2 border-t border-border">
            <div class="p-3 rounded-lg bg-surface-subtle border border-border">
              <span class="font-label text-label-sm text-on-surface-subtle block">Kelas &amp; Wali Kelas Tujuan</span>
              <span id="info-kelas-wali" class="font-headline text-title-md text-text-primary">XI IPA 2 • Wali: Ratna Dewi, S.Pd (Anda)</span>
            </div>
            <div class="p-3 rounded-lg bg-surface-subtle border border-border">
              <span class="font-label text-label-sm text-on-surface-subtle block">Rumus Bobot Nilai Akhir</span>
              <span class="font-headline text-title-md text-text-primary">UH 30% • UTS 30% • UAS 40%</span>
            </div>
            <div class="p-3 rounded-lg bg-primary-soft border border-border">
              <span class="font-label text-label-sm text-on-primary-soft block">KKTP &amp; Rata-Rata Kelas</span>
              <span class="font-headline text-title-md text-text-primary tabular-nums">KKTP 75 • Rata-rata 87,4</span>
            </div>
          </div>
        </section>

        <!-- Tabel Input Nilai Guru Mapel -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 id="table-title" class="font-headline text-title-lg text-text-primary">Daftar Nilai Matematika Wajib — XI IPA 2</h2>
              <p class="font-body text-body-sm text-text-secondary">Nilai akhir, predikat, dan draf deskripsi kompetensi otomatis tersinkron ke Leger &amp; Rapor Wali Kelas.</p>
            </div>
            <button type="button" data-toast-msg="Draft nilai berhasil disimpan sementara." class="toast-btn px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer shrink-0">
              Simpan Draft
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">NIS</th>
                  <th class="py-3 px-4">Nama Siswa</th>
                  <th class="py-3 px-4 text-center">UH (30%)</th>
                  <th class="py-3 px-4 text-center">UTS (30%)</th>
                  <th class="py-3 px-4 text-center">UAS (40%)</th>
                  <th class="py-3 px-4 text-right">Nilai Akhir</th>
                  <th class="py-3 px-4 text-center">Predikat</th>
                  <th class="py-3 px-4">Deskripsi Capaian Kompetensi (Untuk Rapor)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr class="grade-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250101</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Ahmad Fauzan</td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="90" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="92" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="94" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-right font-headline text-title-md text-primary tabular-nums final-score">92,2</td>
                  <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm final-grade">A</span></td>
                  <td class="py-3 px-4"><input type="text" value="Sangat menguasai fungsi komposisi, invers, dan transformasi geometri." class="w-full min-w-[220px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="grade-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250102</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Nadia Putri Pratama</td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="88" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="90" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="89" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-right font-headline text-title-md text-primary tabular-nums final-score">89,0</td>
                  <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm final-grade">A</span></td>
                  <td class="py-3 px-4"><input type="text" value="Menguasai konsep fungsi dan mampu menyelesaikan soal pemodelan." class="w-full min-w-[220px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="grade-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250103</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Rizky Ramadhan</td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="80" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="82" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="85" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-right font-headline text-title-md text-text-primary tabular-nums final-score">82,6</td>
                  <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm final-grade">B</span></td>
                  <td class="py-3 px-4"><input type="text" value="Mampu menyelesaikan operasi matriks dan transformasi geometri dengan baik." class="w-full min-w-[220px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
                <tr class="grade-row hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250104</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Siti Aisyah</td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="86" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="88" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-center"><input type="number" min="0" max="100" value="90" class="score-input w-16 text-center rounded-md border-border bg-background font-mono text-body-sm py-1"></td>
                  <td class="py-3 px-4 text-right font-headline text-title-md text-primary tabular-nums final-score">88,2</td>
                  <td class="py-3 px-4 text-center"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm final-grade">A</span></td>
                  <td class="py-3 px-4"><input type="text" value="Sangat baik dalam menalar konsep persamaan lingkaran dan polinomial." class="w-full min-w-[220px] rounded-md border-border bg-background font-body text-body-sm py-1 px-2"></td>
                </tr>
              </tbody>
            </table>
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
    document.querySelectorAll('.toast-btn').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));

    let activeKelas = 'XI IPA 2';
    let activeWali = 'Ratna Dewi, S.Pd (Anda)';
    document.querySelectorAll('.kelas-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.kelas-tab').forEach(t => {
          t.classList.remove('bg-primary', 'text-on-primary');
          t.classList.add('bg-surface-subtle', 'text-on-surface-subtle');
        });
        tab.classList.remove('bg-surface-subtle', 'text-on-surface-subtle');
        tab.classList.add('bg-primary', 'text-on-primary');
        activeKelas = tab.dataset.kelas;
        activeWali = tab.dataset.wali;
        document.getElementById('info-kelas-wali').textContent = `${activeKelas} • Wali: ${activeWali}`;
        document.getElementById('table-title').textContent = `Daftar Nilai Matematika Wajib — ${activeKelas}`;
        const pill = document.getElementById('status-kirim-pill');
        pill.textContent = `Status: ${tab.dataset.status}`;
      });
    });

    document.querySelectorAll('.grade-row').forEach(row => {
      const inputs = row.querySelectorAll('.score-input');
      const finalEl = row.querySelector('.final-score');
      const gradeEl = row.querySelector('.final-grade');
      inputs.forEach(inp => inp.addEventListener('input', () => {
        const uh = parseFloat(inputs[0].value) || 0;
        const uts = parseFloat(inputs[1].value) || 0;
        const uas = parseFloat(inputs[2].value) || 0;
        const avg = (uh * 0.3 + uts * 0.3 + uas * 0.4);
        finalEl.textContent = avg.toFixed(1).replace('.', ',');
        gradeEl.textContent = avg >= 88 ? 'A' : avg >= 78 ? 'B' : 'C';
      }));
    });

    document.getElementById('btn-kirim-wali')?.addEventListener('click', () => {
      const pill = document.getElementById('status-kirim-pill');
      pill.textContent = 'Status: Final Terkirim ke Wali Kelas';
      pill.className = 'px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm';
      showToast(`Nilai Matematika Wajib kelas ${activeKelas} difinalisasi & dikirim ke Wali Kelas (${activeWali}).`);
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_input_nilai_mata_pelajaran
</script>
