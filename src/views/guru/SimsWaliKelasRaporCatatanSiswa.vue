<template>
  <div class="p-6 space-y-6">


  <div class="min-h-[1024px] flex bg-background" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <div id="mobile-sidebar-backdrop" hidden class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"></div>

    <!-- Sidebar Guru & Wali Kelas -->
    <aside id="app-sidebar" aria-label="Navigasi Guru dan Wali Kelas" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 -translate-x-full lg:translate-x-0 lg:static transition-transform duration-state-change ease-state-change shrink-0" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex items-center justify-between gap-gutter-sm">
          <div class="flex items-center gap-gutter-sm min-w-0">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Guru</span>
              <span class="font-body text-label-sm text-accent truncate">SMA Negeri 1 Nusantara</span>
            </div>
          </div>
          <button id="close-mobile-sidebar" type="button" aria-label="Tutup menu" class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary cursor-pointer shrink-0">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>

        <nav class="px-gutter-sm py-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-1">
            <span class="px-gutter-sm font-label text-label-sm text-text-muted uppercase tracking-wider">Mengajar</span>
            <a href="../sims-guru-walikelas/SimsGuruWaliKelas.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md text-border-strong hover:bg-surface/10 font-label text-label-md">
              <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0"></i><span>Dashboard Guru</span>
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
            <a href="../sims-walikelas-rapor/SimsWaliKelasRapor.html" class="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-md bg-primary text-on-primary font-label text-label-md">
              <i data-lucide="award" class="w-4 h-4 shrink-0"></i><span>E-Rapor Siswa</span>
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
              <h1 class="font-headline text-title-md text-text-primary truncate">Sistem E-Rapor Kurikulum Merdeka — XI IPA 2</h1>
              <span class="font-body text-label-sm text-text-secondary truncate">Fase F • Semester Ganjil TA 2026/2027 • Wali Kelas: Ratna Dewi, S.Pd</span>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" data-toast-msg="Sinkronisasi nilai dari 12 guru mata pelajaran selesai." class="toast-btn px-3 py-1.5 rounded-md bg-surface-subtle hover:bg-border/60 border border-border text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-primary"></i><span>Sinkron Nilai Mapel</span>
            </button>
            <button type="button" data-toast-msg="Mengunduh Leger E-Rapor XI IPA 2 (Excel)..." class="toast-btn hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-subtle hover:bg-border/60 border border-border text-text-primary font-label text-label-sm cursor-pointer">
              <i data-lucide="file-spreadsheet" class="w-3.5 h-3.5 text-success"></i><span>Unduh Leger</span>
            </button>
            <button id="btn-finalisasi-rapor" type="button" class="px-3.5 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
              <i data-lucide="printer" class="w-4 h-4"></i><span>Cetak Rapor Massal</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">

        <!-- 4 KPI Ringkasan E-Rapor -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Nilai Mapel Terkunci</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">12 / 12 Mapel</span>
            <span class="font-body text-label-sm text-success">Seluruh guru mapel sudah final</span>
          </article>
          <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-primary-soft">Penilaian P5 &amp; Kokurikuler</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">34 / 34 Siswa</span>
            <span class="font-body text-label-sm text-on-primary-soft">Tema: Rekayasa &amp; Teknologi</span>
          </article>
          <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-success-soft">E-Rapor Tervalidasi Wali</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">32 / 34 Siswa</span>
            <span class="font-body text-label-sm text-on-success-soft">Siap tanda tangan Kepala Sekolah</span>
          </article>
          <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
            <span class="font-label text-label-sm text-on-warning-soft">Menunggu Finalisasi</span>
            <span class="font-headline text-headline-md text-text-primary tabular-nums">2 Siswa</span>
            <span class="font-body text-label-sm text-on-warning-soft">Rizky Ramadhan, Dimas Pratama</span>
          </article>
        </section>

        <!-- Editor E-Rapor Lengkap per Siswa -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <!-- Selector Siswa & Status Akademik -->
          <div class="p-gutter-md md:px-gutter-lg border-b border-border bg-surface-subtle/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
              <label class="flex flex-col gap-1 min-w-0 sm:w-80">
                <span class="font-label text-label-sm text-text-secondary">Pilih Siswa untuk Diedit E-Rapornya</span>
                <select id="erapor-student-select" class="rounded-lg border-border bg-surface font-label text-label-md text-text-primary">
                  <option value="rizky">20250103 — Rizky Ramadhan (Menunggu Finalisasi)</option>
                  <option value="dimas">20250105 — Dimas Pratama (Menunggu Finalisasi)</option>
                  <option value="ahmad">20250101 — Ahmad Fauzan (Tervalidasi)</option>
                  <option value="nadia">20250102 — Nadia Putri Pratama (Tervalidasi)</option>
                </select>
              </label>
              <div class="flex flex-wrap items-center gap-2 pt-4 sm:pt-0">
                <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary">NISN: 0084921089</span>
                <span class="px-2.5 py-1 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm">Rata-Rata: 82,5</span>
                <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-label text-label-sm text-on-surface-subtle">Absensi: 0 S • 1 I • 0 A</span>
              </div>
            </div>
            <button type="button" data-toast-msg="Membuka pratinjau dokumen PDF E-Rapor Rizky Ramadhan..." class="toast-btn px-3 py-2 rounded-lg bg-surface hover:bg-surface-subtle border border-border text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 self-start lg:self-auto">
              <i data-lucide="eye" class="w-4 h-4 text-primary"></i><span>Pratinjau PDF Rapor</span>
            </button>
          </div>

          <form id="rapor-form" class="p-gutter-lg flex flex-col gap-6">
            <!-- Bagian A: Nilai & Capaian Kompetensi Mapel (Sinkron dari Guru Mapel) -->
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between">
                <h2 class="font-headline text-title-md text-text-primary">A. Nilai Akhir &amp; Deskripsi Capaian Kompetensi</h2>
                <span class="font-label text-label-sm text-text-secondary">Otomatis tersinkron dari Guru Mata Pelajaran</span>
              </div>
              <div class="overflow-x-auto border border-border rounded-lg">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                      <th class="py-2.5 px-3">Mata Pelajaran</th>
                      <th class="py-2.5 px-3 text-center">Nilai</th>
                      <th class="py-2.5 px-3 text-center">Predikat</th>
                      <th class="py-2.5 px-3">Deskripsi Capaian Kompetensi (Dapat Disesuaikan)</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-border font-body text-body-sm">
                    <tr>
                      <td class="py-2.5 px-3 font-label text-label-sm text-text-primary">Matematika Wajib</td>
                      <td class="py-2.5 px-3 text-center font-mono text-mono-sm font-semibold text-primary">82</td>
                      <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">B</span></td>
                      <td class="py-2.5 px-3"><input type="text" value="Mampu menyelesaikan operasi matriks dan transformasi geometri dengan baik; perlu penguatan pada soal cerita turunan." class="w-full rounded-md border-border bg-background text-body-sm py-1"></td>
                    </tr>
                    <tr>
                      <td class="py-2.5 px-3 font-label text-label-sm text-text-primary">Bahasa Indonesia</td>
                      <td class="py-2.5 px-3 text-center font-mono text-mono-sm font-semibold text-primary">85</td>
                      <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">B</span></td>
                      <td class="py-2.5 px-3"><input type="text" value="Terampil menyusun teks eksplanasi dan karya ilmiah sederhana dengan struktur ejaan yang tepat." class="w-full rounded-md border-border bg-background text-body-sm py-1"></td>
                    </tr>
                    <tr>
                      <td class="py-2.5 px-3 font-label text-label-sm text-text-primary">Fisika Peminatan</td>
                      <td class="py-2.5 px-3 text-center font-mono text-mono-sm font-semibold text-primary">80</td>
                      <td class="py-2.5 px-3 text-center"><span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">B</span></td>
                      <td class="py-2.5 px-3"><input type="text" value="Memahami konsep hukum Newton dan fluida statis; tingkatkan ketelitian konversi satuan." class="w-full rounded-md border-border bg-background text-body-sm py-1"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Bagian B & C: P5 Kokurikuler + Ekstrakurikuler -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- P5 -->
              <div class="p-4 rounded-xl bg-surface-subtle/60 border border-border flex flex-col gap-3">
                <h2 class="font-headline text-title-md text-text-primary">B. Kokurikuler / Projek P5</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label class="flex flex-col gap-1">
                    <span class="font-label text-label-sm text-text-secondary">Tema Projek</span>
                    <input type="text" value="Rekayasa &amp; Teknologi Sekolah" class="rounded-lg border-border bg-surface font-body text-body-sm">
                  </label>
                  <label class="flex flex-col gap-1">
                    <span class="font-label text-label-sm text-text-secondary">Capaian Dimensi P5</span>
                    <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                      <option>Berkembang Sesuai Harapan (BSH)</option>
                      <option>Sangat Berkembang (SAB)</option>
                      <option>Sedang Berkembang (SB)</option>
                    </select>
                  </label>
                </div>
                <label class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-text-secondary">Catatan Proses P5</span>
                  <textarea rows="2" class="rounded-lg border-border bg-surface font-body text-body-sm">Aktif berkolaborasi dalam merancang purwarupa sistem penyiraman tanaman otomatis berbasis sensor.</textarea>
                </label>
              </div>

              <!-- Ekstrakurikuler -->
              <div class="p-4 rounded-xl bg-surface-subtle/60 border border-border flex flex-col gap-3">
                <h2 class="font-headline text-title-md text-text-primary">C. Kegiatan Ekstrakurikuler</h2>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Basket</option>
                    <option>Pramuka</option>
                    <option>KIR Sains</option>
                  </select>
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Sangat Baik (A)</option>
                    <option>Baik (B)</option>
                    <option>Cukup (C)</option>
                  </select>
                  <input type="text" value="Aktif di tim inti kelas XI" class="rounded-lg border-border bg-surface font-body text-body-sm">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Pramuka Wajib</option>
                    <option>PMR</option>
                    <option>Tidak Ada</option>
                  </select>
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Baik (B)</option>
                    <option>Sangat Baik (A)</option>
                    <option>Cukup (C)</option>
                  </select>
                  <input type="text" value="Mengikuti latihan rutin" class="rounded-lg border-border bg-surface font-body text-body-sm">
                </div>
              </div>
            </div>

            <!-- Bagian D: Sikap, Keputusan & Catatan Wali Kelas -->
            <div class="p-4 rounded-xl bg-primary-soft/30 border border-primary/20 flex flex-col gap-4">
              <h2 class="font-headline text-title-md text-text-primary">D. Sikap, Status Akademik &amp; Catatan Wali Kelas</h2>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-text-primary">Predikat Sikap Spiritual &amp; Sosial</span>
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Sangat Baik (A)</option>
                    <option>Baik (B)</option>
                    <option>Cukup (C)</option>
                  </select>
                </label>
                <label class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-text-primary">Status Kenaikan / Kelanjutan</span>
                  <select class="rounded-lg border-border bg-surface font-body text-body-sm">
                    <option>Lanjut ke Semester Genap (XI IPA 2)</option>
                    <option>Lanjut dengan Pendampingan Akademik</option>
                  </select>
                </label>
                <label class="flex flex-col gap-1">
                  <span class="font-label text-label-sm text-text-primary">Tanggal Terbit Rapor</span>
                  <input type="date" value="2026-12-26" class="rounded-lg border-border bg-surface font-body text-body-sm">
                </label>
              </div>
              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-sm text-text-primary">Catatan Wali Kelas di E-Rapor</span>
                <textarea rows="3" class="rounded-lg border-border bg-surface font-body text-body-sm" placeholder="Contoh: Rizky menunjukkan peningkatan konsistensi dalam tugas Matematika. Pertahankan kedisiplinan kehadiran di semester genap."></textarea>
              </label>
              <div class="flex flex-wrap items-center justify-end gap-2">
                <button type="button" data-toast-msg="Draft E-Rapor disimpan sementara." class="toast-btn px-4 py-2 rounded-lg bg-surface hover:bg-surface-subtle border border-border text-text-primary font-label text-label-sm cursor-pointer">
                  Simpan Draft
                </button>
                <button type="submit" class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i><span>Validasi &amp; Tandai Siap Cetak</span>
                </button>
              </div>
            </div>
          </form>
        </section>

        <!-- Tabel Monitoring Kelengkapan E-Rapor Siswa -->
        <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Monitoring Kelengkapan E-Rapor Kelas XI IPA 2</h2>
              <p class="font-body text-body-sm text-text-secondary">Memastikan nilai mapel, P5, ekskul, absensi, dan catatan wali terisi sebelum pencetakan.</p>
            </div>
            <span class="font-mono text-mono-sm text-text-secondary self-start">32 / 34 Tervalidasi</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                  <th class="py-3 px-4">NIS</th>
                  <th class="py-3 px-4">Nama Siswa</th>
                  <th class="py-3 px-4 text-center">Mapel</th>
                  <th class="py-3 px-4 text-center">P5</th>
                  <th class="py-3 px-4 text-center">Ekskul</th>
                  <th class="py-3 px-4 text-center">Catatan Wali</th>
                  <th class="py-3 px-4">Status E-Rapor</th>
                  <th class="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border font-body text-body-sm">
                <tr class="hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250101</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Ahmad Fauzan</td>
                  <td class="py-3 px-4 text-center font-mono text-mono-sm text-success">12/12</td>
                  <td class="py-3 px-4 text-center text-success font-label text-label-sm">SAB</td>
                  <td class="py-3 px-4 text-center text-text-secondary">2 Ekskul</td>
                  <td class="py-3 px-4 text-center text-success font-label text-label-sm">Terisi</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Siap Cetak</span></td>
                  <td class="py-3 px-4 text-right"><button type="button" data-toast-msg="Membuka pratinjau E-Rapor Ahmad Fauzan" class="toast-btn font-label text-label-sm text-primary hover:underline cursor-pointer">Pratinjau</button></td>
                </tr>
                <tr class="hover:bg-surface-subtle/50">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250102</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Nadia Putri Pratama</td>
                  <td class="py-3 px-4 text-center font-mono text-mono-sm text-success">12/12</td>
                  <td class="py-3 px-4 text-center text-success font-label text-label-sm">SAB</td>
                  <td class="py-3 px-4 text-center text-text-secondary">2 Ekskul</td>
                  <td class="py-3 px-4 text-center text-success font-label text-label-sm">Terisi</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Siap Cetak</span></td>
                  <td class="py-3 px-4 text-right"><button type="button" data-toast-msg="Membuka pratinjau E-Rapor Nadia Putri Pratama" class="toast-btn font-label text-label-sm text-primary hover:underline cursor-pointer">Pratinjau</button></td>
                </tr>
                <tr class="hover:bg-surface-subtle/50 bg-warning-soft/30">
                  <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">20250103</td>
                  <td class="py-3 px-4 font-label text-label-md text-text-primary">Rizky Ramadhan</td>
                  <td class="py-3 px-4 text-center font-mono text-mono-sm text-success">12/12</td>
                  <td class="py-3 px-4 text-center text-primary font-label text-label-sm">BSH</td>
                  <td class="py-3 px-4 text-center text-text-secondary">2 Ekskul</td>
                  <td class="py-3 px-4 text-center text-on-warning-soft font-label text-label-sm">Belum</td>
                  <td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Menunggu</span></td>
                  <td class="py-3 px-4 text-right"><button type="button" data-toast-msg="Rizky Ramadhan dipilih pada editor E-Rapor di atas" class="toast-btn font-label text-label-sm text-primary hover:underline cursor-pointer">Edit</button></td>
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

    document.getElementById('rapor-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('E-Rapor siswa berhasil divalidasi dan ditandai Siap Cetak.');
    });
    document.getElementById('btn-finalisasi-rapor')?.addEventListener('click', () => {
      showToast('Menyiapkan berkas cetak PDF 32 E-Rapor XI IPA 2...');
    });
    document.querySelectorAll('.toast-btn').forEach(b => b.addEventListener('click', () => showToast(b.dataset.toastMsg)));
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_wali_kelas_rapor_catatan_siswa
</script>
