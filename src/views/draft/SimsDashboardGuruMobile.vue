<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[884px] flex bg-background pb-20 lg:pb-0" data-stitch-vh="min-h-[884px]===min-h-screen">
    <div id="mobile-sidebar-backdrop" hidden class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"></div>

    <!-- Sidebar (Guru + Wali Kelas) -->
    <aside id="app-sidebar" aria-label="Navigasi Guru" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[884px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-state-change ease-state-change shrink-0" data-stitch-vh="min-h-[884px]===min-h-screen">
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
              <span class="font-headline text-title-md text-on-secondary">SIMS Guru</span>
              <span class="font-body text-label-sm text-accent truncate">SMA Negeri 1 Nusantara</span>
            </div>
          </div>
        </div>

        <nav class="px-gutter-sm py-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Mengajar</span>
            <button type="button" data-view="dashboard" class="teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md text-left cursor-pointer">
              <i data-lucide="layout-dashboard" class="w-4 h-4"></i><span>Dashboard</span>
            </button>
            <button type="button" data-view="jadwal" class="teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md text-left cursor-pointer">
              <i data-lucide="calendar-days" class="w-4 h-4"></i><span>Jadwal Mengajar</span>
            </button>
            <button type="button" data-view="absensi" class="teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md text-left cursor-pointer">
              <i data-lucide="calendar-check" class="w-4 h-4"></i><span>Absensi</span>
            </button>
            <button type="button" data-view="nilai" class="teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md text-left cursor-pointer">
              <i data-lucide="book-open" class="w-4 h-4"></i><span>Nilai</span>
            </button>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Wali Kelas (XI IPA 2)</span>
            <button type="button" data-view="walikelas" class="teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md text-left cursor-pointer">
              <i data-lucide="users" class="w-4 h-4"></i><span>Ringkasan &amp; Catatan</span>
            </button>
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

    <!-- Main Mobile-First Column -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Compact Sticky Topbar -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md py-3 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <button id="open-mobile-sidebar" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface text-text-primary border border-border cursor-pointer shrink-0">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
          <div class="flex flex-col min-w-0">
            <span class="font-headline text-title-md text-text-primary truncate">Halo, Ibu Ratna Dewi</span>
            <span class="font-body text-label-sm text-text-secondary truncate">Selasa, 22 Des 2026</span>
          </div>
        </div>
        <button type="button" data-toast-msg="1 kelas belum diabsen hari ini" class="toast-trigger relative inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0" aria-label="Notifikasi">
          <i data-lucide="bell" class="w-5 h-5"></i>
          <span class="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary"></span>
        </button>
      </header>

      <main class="flex-1 p-gutter-md max-w-4xl w-full mx-auto flex flex-col gap-gutter-md">

        <!-- VIEW 1: DASHBOARD GURU -->
        <div id="view-dashboard" class="teacher-panel flex flex-col gap-gutter-md">
          <!-- Alert Cards -->
          <div class="grid grid-cols-2 gap-gutter-sm">
            <button type="button" data-view="absensi" class="teacher-nav-trigger bg-warning-soft border border-border rounded-xl p-3 text-left flex flex-col gap-1 cursor-pointer">
              <span class="font-label text-label-sm text-on-warning-soft">Belum Diabsen</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">1 Kelas</span>
              <span class="font-body text-label-sm text-on-surface-subtle">XI IPA 2 • Jam 3–4</span>
            </button>
            <button type="button" data-view="nilai" class="teacher-nav-trigger bg-primary-soft border border-border rounded-xl p-3 text-left flex flex-col gap-1 cursor-pointer">
              <span class="font-label text-label-sm text-on-primary-soft">Nilai Belum Diisi</span>
              <span class="font-headline text-headline-md text-text-primary tabular-nums">2 Tugas</span>
              <span class="font-body text-label-sm text-on-surface-subtle">X IPA 1 &amp; X IPA 3</span>
            </button>
          </div>

          <!-- Today's Teaching Schedule -->
          <section class="flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between">
              <h2 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Hari Ini</h2>
              <span class="font-mono text-mono-sm text-text-secondary">3 Sesi</span>
            </div>

            <!-- Period 1-2 (Done) -->
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Jam 1–2 • 07:15–08:45</span>
                  <h3 class="font-headline text-title-md text-text-primary mt-1.5">X IPA 1 — Matematika Wajib</h3>
                  <p class="font-body text-body-sm text-text-secondary">Ruang 201 • 36 Siswa</p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">Sudah Absen</span>
              </div>
            </article>

            <!-- Period 3-4 (Current - Large Touch CTA) -->
            <article class="bg-surface border-2 border-primary rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Jam 3–4 • 09:00–10:30</span>
                  <h3 class="font-headline text-title-md text-text-primary mt-1.5">XI IPA 2 — Matematika Wajib</h3>
                  <p class="font-body text-body-sm text-text-secondary">Ruang 204 • 34 Siswa</p>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm shrink-0">Berlangsung</span>
              </div>
              <button type="button" data-view="absensi" class="teacher-nav-trigger w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer">
                <i data-lucide="calendar-check" class="w-5 h-5"></i>
                <span>Input Absensi Sekarang</span>
              </button>
            </article>

            <!-- Period 5-6 -->
            <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
              <span class="self-start px-2 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Jam 5–6 • 10:45–12:15</span>
              <h3 class="font-headline text-title-md text-text-primary">X IPA 3 — Matematika Wajib</h3>
              <p class="font-body text-body-sm text-text-secondary">Ruang 202 • 35 Siswa</p>
            </article>
          </section>

          <!-- Latest Announcement -->
          <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-primary uppercase">Pengumuman Terbaru</span>
            <p class="font-label text-label-md text-text-primary">Batas Akhir Input Nilai Rapor: 24 Des 2026</p>
            <p class="font-body text-body-sm text-text-secondary">Mohon finalisasi nilai UH, UTS, dan UAS sebelum pukul 16:00 WIB.</p>
          </section>
        </div>

        <!-- VIEW 2: ABSENSI (Touch-Friendly H/I/S/A) -->
        <div id="view-absensi" hidden class="teacher-panel flex flex-col gap-gutter-md">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 class="font-headline text-title-lg text-text-primary">Input Absensi Kelas</h2>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select aria-label="Pilih Kelas" class="w-full px-3 py-2.5 rounded-md border border-border bg-background font-body text-body-sm">
                <option selected>XI IPA 2 (34 Siswa)</option>
                <option>X IPA 1 (36 Siswa)</option>
                <option>X IPA 3 (35 Siswa)</option>
              </select>
              <input type="date" value="2026-12-22" aria-label="Tanggal" class="w-full px-3 py-2.5 rounded-md border border-border bg-background font-body text-body-sm">
              <select aria-label="Jam Pelajaran" class="w-full px-3 py-2.5 rounded-md border border-border bg-background font-body text-body-sm">
                <option selected>Jam 3–4 (09:00–10:30)</option>
                <option>Jam 1–2 (07:15–08:45)</option>
              </select>
            </div>
            <button type="button" id="mark-all-present" class="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-primary-soft text-on-primary-soft font-label text-label-md border border-primary/20 cursor-pointer">
              Tandai Semua Hadir (H)
            </button>
          </div>

          <!-- Student Attendance List with Large H/I/S/A Segmented Buttons -->
          <div class="flex flex-col gap-2" id="attendance-student-list">
            <div class="att-row bg-surface border border-border rounded-xl p-3 flex items-center justify-between gap-2">
              <div class="min-w-0"><p class="font-label text-label-md text-text-primary truncate">1. Nadia Putri</p><p class="font-mono text-mono-sm text-text-secondary">NIS 20250101</p></div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-status="H" class="att-btn w-10 h-10 rounded-md bg-success text-on-success font-label text-label-md cursor-pointer">H</button>
                <button type="button" data-status="I" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">I</button>
                <button type="button" data-status="S" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">S</button>
                <button type="button" data-status="A" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">A</button>
              </div>
            </div>
            <div class="att-row bg-surface border border-border rounded-xl p-3 flex items-center justify-between gap-2">
              <div class="min-w-0"><p class="font-label text-label-md text-text-primary truncate">2. Bima Sakti</p><p class="font-mono text-mono-sm text-text-secondary">NIS 20250102</p></div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-status="H" class="att-btn w-10 h-10 rounded-md bg-success text-on-success font-label text-label-md cursor-pointer">H</button>
                <button type="button" data-status="I" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">I</button>
                <button type="button" data-status="S" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">S</button>
                <button type="button" data-status="A" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">A</button>
              </div>
            </div>
            <div class="att-row bg-surface border border-border rounded-xl p-3 flex items-center justify-between gap-2">
              <div class="min-w-0"><p class="font-label text-label-md text-text-primary truncate">3. Citra Lestari</p><p class="font-mono text-mono-sm text-text-secondary">NIS 20250103</p></div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-status="H" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">H</button>
                <button type="button" data-status="I" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">I</button>
                <button type="button" data-status="S" class="att-btn w-10 h-10 rounded-md bg-warning text-on-warning font-label text-label-md cursor-pointer">S</button>
                <button type="button" data-status="A" class="att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer">A</button>
              </div>
            </div>
          </div>

          <button type="button" data-toast-msg="Absensi kelas XI IPA 2 berhasil disimpan!" class="toast-trigger w-full min-h-[48px] rounded-lg bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer">
            Simpan Absensi
          </button>
        </div>

        <!-- VIEW 3: NILAI (Auto Final Calculation & Below-KKM Indicator) -->
        <div id="view-nilai" hidden class="teacher-panel flex flex-col gap-gutter-md">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 class="font-headline text-title-lg text-text-primary">Input Nilai Siswa (KKM: 75)</h2>
            <div class="grid grid-cols-2 gap-2">
              <select aria-label="Kelas" class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm"><option>XI IPA 2</option><option>X IPA 1</option></select>
              <select aria-label="Mata Pelajaran" class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm"><option>Matematika Wajib</option></select>
            </div>
            <div class="overflow-x-auto border border-border rounded-lg">
              <table class="w-full text-left border-collapse">
                <thead><tr class="bg-surface-subtle border-b border-border"><th class="px-3 py-2 font-label text-label-sm">Siswa</th><th class="px-2 py-2 font-label text-label-sm">Tgs</th><th class="px-2 py-2 font-label text-label-sm">UH</th><th class="px-2 py-2 font-label text-label-sm">UTS</th><th class="px-2 py-2 font-label text-label-sm">UAS</th><th class="px-3 py-2 font-label text-label-sm">Akhir</th></tr></thead>
                <tbody class="divide-y divide-border font-body text-body-sm">
                  <tr class="grade-row">
                    <td class="px-3 py-2.5 font-medium">Nadia Putri</td>
                    <td class="px-2 py-2"><input type="number" value="90" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="88" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="85" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="92" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-3 py-2.5"><span class="grade-final px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm tabular-nums">88.8</span></td>
                  </tr>
                  <tr class="grade-row">
                    <td class="px-3 py-2.5 font-medium">Dimas Saputra</td>
                    <td class="px-2 py-2"><input type="number" value="72" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="68" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="70" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-2 py-2"><input type="number" value="74" min="0" max="100" class="grade-input w-14 px-1.5 py-1 rounded border border-border text-center tabular-nums"></td>
                    <td class="px-3 py-2.5"><span class="grade-final px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-mono text-mono-sm tabular-nums">71.0</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button type="button" data-toast-msg="Nilai berhasil disimpan!" class="toast-trigger w-full min-h-[44px] rounded-lg bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan Nilai</button>
          </div>
        </div>

        <!-- VIEW 4: JADWAL MENGAJAR -->
        <div id="view-jadwal" hidden class="teacher-panel flex flex-col gap-gutter-sm">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Mingguan</h2>
            <div class="flex flex-col divide-y divide-border font-body text-body-sm">
              <div class="py-2.5 flex justify-between"><span class="font-medium">Senin • Jam 1–2</span><span>X IPA 1 • R. 201</span></div>
              <div class="py-2.5 flex justify-between"><span class="font-medium">Selasa • Jam 3–4</span><span>XI IPA 2 • R. 204</span></div>
              <div class="py-2.5 flex justify-between"><span class="font-medium">Rabu • Jam 1–2</span><span>X IPA 3 • R. 202</span></div>
              <div class="py-2.5 flex justify-between"><span class="font-medium">Kamis • Jam 5–6</span><span>XI IPA 2 • R. 204</span></div>
            </div>
          </div>
        </div>

        <!-- VIEW 5: WALI KELAS -->
        <div id="view-walikelas" hidden class="teacher-panel flex flex-col gap-gutter-md">
          <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 class="font-headline text-title-lg text-text-primary">Ringkasan Wali Kelas — XI IPA 2</h2>
            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="p-2.5 rounded-lg bg-background border border-border"><span class="font-label text-label-sm text-text-secondary">Siswa</span><p class="font-headline text-title-lg tabular-nums">34</p></div>
              <div class="p-2.5 rounded-lg bg-background border border-border"><span class="font-label text-label-sm text-text-secondary">Hadir</span><p class="font-headline text-title-lg text-success tabular-nums">97,1%</p></div>
              <div class="p-2.5 rounded-lg bg-background border border-border"><span class="font-label text-label-sm text-text-secondary">Rata-rata</span><p class="font-headline text-title-lg text-primary tabular-nums">85,2</p></div>
            </div>
            <div class="pt-2 border-t border-border flex flex-col gap-2">
              <h3 class="font-label text-label-md text-text-primary">Tambah Catatan Siswa</h3>
              <select aria-label="Pilih Siswa" class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm">
                <option>Dimas Saputra</option><option>Nadia Putri</option><option>Citra Lestari</option>
              </select>
              <textarea rows="2" placeholder="Tulis catatan pembinaan atau prestasi siswa..." class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm"></textarea>
              <button type="button" data-toast-msg="Catatan wali kelas berhasil ditambahkan!" class="toast-trigger w-full min-h-[44px] rounded-lg bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan Catatan</button>
            </div>
          </div>
        </div>

      </main>
    </div>

    <!-- Mobile Bottom Navigation Bar -->
    <nav aria-label="Navigasi cepat mobile" class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border px-2 py-1.5 grid grid-cols-5 gap-1">
      <button type="button" data-view="dashboard" class="mobile-bottom-btn flex flex-col items-center justify-center py-1 text-primary font-label text-label-sm cursor-pointer">
        <i data-lucide="layout-dashboard" class="w-5 h-5"></i><span>Beranda</span>
      </button>
      <button type="button" data-view="jadwal" class="mobile-bottom-btn flex flex-col items-center justify-center py-1 text-text-secondary font-label text-label-sm cursor-pointer">
        <i data-lucide="calendar-days" class="w-5 h-5"></i><span>Jadwal</span>
      </button>
      <button type="button" data-view="absensi" class="mobile-bottom-btn flex flex-col items-center justify-center py-1 text-text-secondary font-label text-label-sm cursor-pointer">
        <i data-lucide="calendar-check" class="w-5 h-5"></i><span>Absensi</span>
      </button>
      <button type="button" data-view="nilai" class="mobile-bottom-btn flex flex-col items-center justify-center py-1 text-text-secondary font-label text-label-sm cursor-pointer">
        <i data-lucide="book-open" class="w-5 h-5"></i><span>Nilai</span>
      </button>
      <button type="button" data-view="walikelas" class="mobile-bottom-btn flex flex-col items-center justify-center py-1 text-text-secondary font-label text-label-sm cursor-pointer">
        <i data-lucide="users" class="w-5 h-5"></i><span>Wali</span>
      </button>
    </nav>
  </div>

  <div id="sims-toast" hidden role="status" class="fixed bottom-20 lg:bottom-5 right-4 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2">
    <i data-lucide="check-circle-2" class="w-4 h-4 text-accent shrink-0"></i>
    <span id="sims-toast-text" class="font-body text-body-sm"></span>
  </div>

  <script>
    document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();
      const sidebar = document.getElementById('app-sidebar');
      const backdrop = document.getElementById('mobile-sidebar-backdrop');
      const toggleSidebar = (open) => {
        if (!sidebar || !backdrop) return;
        sidebar.classList.toggle('-translate-x-full', !open);
        backdrop.hidden = !open;
      };
      document.getElementById('open-mobile-sidebar')?.addEventListener('click', () => toggleSidebar(true));
      document.getElementById('close-mobile-sidebar')?.addEventListener('click', () => toggleSidebar(false));
      backdrop?.addEventListener('click', () => toggleSidebar(false));

      const toast = document.getElementById('sims-toast');
      const toastText = document.getElementById('sims-toast-text');
      let timer;
      const showToast = (msg) => {
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.hidden = false;
        clearTimeout(timer);
        timer = setTimeout(() => toast.hidden = true, 2600);
      };
      document.querySelectorAll('.toast-trigger').forEach(el => el.addEventListener('click', () => showToast(el.getAttribute('data-toast-msg') || 'OK')));

      const switchView = (viewName) => {
        document.querySelectorAll('.teacher-panel').forEach(p => p.hidden = p.id !== 'view-' + viewName);
        document.querySelectorAll('.mobile-bottom-btn').forEach(b => {
          const active = b.getAttribute('data-view') === viewName;
          b.className = active
            ? 'mobile-bottom-btn flex flex-col items-center justify-center py-1 text-primary font-label text-label-sm cursor-pointer'
            : 'mobile-bottom-btn flex flex-col items-center justify-center py-1 text-text-secondary font-label text-label-sm cursor-pointer';
        });
        document.querySelectorAll('.teacher-nav-btn').forEach(b => {
          const active = b.getAttribute('data-view') === viewName;
          b.className = active
            ? 'teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md text-left cursor-pointer'
            : 'teacher-nav-btn flex items-center gap-gutter-sm px-gutter-sm py-2.5 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md text-left cursor-pointer';
        });
        toggleSidebar(false);
      };
      document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => switchView(btn.getAttribute('data-view'))));

      // Interactive H/I/S/A segmented buttons
      const statusStyles = {
        H: 'bg-success text-on-success',
        I: 'bg-accent text-on-accent',
        S: 'bg-warning text-on-warning',
        A: 'bg-error text-on-error'
      };
      document.querySelectorAll('.att-row').forEach(row => {
        const btns = row.querySelectorAll('.att-btn');
        btns.forEach(btn => {
          btn.addEventListener('click', () => {
            btns.forEach(b => { b.className = 'att-btn w-10 h-10 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-md cursor-pointer'; });
            const st = btn.getAttribute('data-status');
            btn.className = 'att-btn w-10 h-10 rounded-md font-label text-label-md cursor-pointer ' + (statusStyles[st] || 'bg-primary text-on-primary');
          });
        });
      });

      document.getElementById('mark-all-present')?.addEventListener('click', () => {
        document.querySelectorAll('.att-row').forEach(row => {
          row.querySelector('.att-btn[data-status="H"]')?.click();
        });
        showToast('Semua siswa ditandai Hadir (H)');
      });

      // Automatic final grade calculation
      document.querySelectorAll('.grade-row').forEach(row => {
        const inputs = row.querySelectorAll('.grade-input');
        const out = row.querySelector('.grade-final');
        const recalc = () => {
          let sum = 0;
          inputs.forEach(i => sum += Number(i.value || 0));
          const avg = sum / (inputs.length || 1);
          if (out) {
            out.textContent = avg.toFixed(1);
            out.className = avg < 75
              ? 'grade-final px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-mono text-mono-sm tabular-nums'
              : 'grade-final px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm tabular-nums';
          }
        };
        inputs.forEach(i => i.addEventListener('input', recalc));
      });
    });
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_dashboard_guru_mobile
</script>
