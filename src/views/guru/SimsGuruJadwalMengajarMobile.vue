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
          <h1 class="font-headline text-title-md text-text-primary truncate leading-tight">Jadwal Mengajar</h1>
          <span class="font-body text-label-sm text-on-surface-subtle truncate">Ratna Dewi, S.Pd • Matematika</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">18 JP/Mgg</span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Day Selector -->
      <section aria-label="Pilih Hari" class="bg-surface border border-border rounded-xl p-1.5 shadow-sm grid grid-cols-5 gap-1">
        <button type="button" data-day="senin" onclick="selectTeacherDay(&#39;senin&#39;)" class="t-day-btn py-2 rounded-lg font-label text-label-sm text-on-surface-subtle cursor-pointer">Sen</button>
        <button type="button" data-day="selasa" onclick="selectTeacherDay(&#39;selasa&#39;)" class="t-day-btn py-2 rounded-lg font-label text-label-sm bg-primary text-on-primary cursor-pointer">Sel</button>
        <button type="button" data-day="rabu" onclick="selectTeacherDay(&#39;rabu&#39;)" class="t-day-btn py-2 rounded-lg font-label text-label-sm text-on-surface-subtle cursor-pointer">Rab</button>
        <button type="button" data-day="kamis" onclick="selectTeacherDay(&#39;kamis&#39;)" class="t-day-btn py-2 rounded-lg font-label text-label-sm text-on-surface-subtle cursor-pointer">Kam</button>
        <button type="button" data-day="jumat" onclick="selectTeacherDay(&#39;jumat&#39;)" class="t-day-btn py-2 rounded-lg font-label text-label-sm text-on-surface-subtle cursor-pointer">Jum</button>
      </section>

      <!-- Schedule List -->
      <section id="teacher-schedule-list" class="flex flex-col gap-3" aria-label="Daftar Sesi Mengajar"></section>
    </main>

    <!-- Bottom Navigation -->
    <nav aria-label="Navigasi Guru Mobile" class="fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border grid grid-cols-5 py-2 px-1">
      <a href="../sims-dashboard-teacher/SimsDashboardTeacher.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
        <i data-lucide="layout-dashboard" class="w-5 h-5"></i><span>Beranda</span>
      </a>
      <a href="../sims-guru-jadwal-mobile/SimsGuruJadwalMobile.html" class="flex flex-col items-center gap-1 py-1 text-primary font-label text-label-sm">
        <i data-lucide="calendar-days" class="w-5 h-5"></i><span>Jadwal</span>
      </a>
      <a href="../sims-guru-absensi-mobile/SimsGuruAbsensiMobile.html" class="flex flex-col items-center gap-1 py-1 text-on-surface-subtle font-label text-label-sm">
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
    const T_DATA = {
      senin: [
        { jam: 'Jam 1–2 • 07:45–09:15', kelas: 'XII IPA 1', mapel: 'Matematika Peminatan', ruang: 'Ruang 301 • 32 Siswa', status: 'Selesai' },
        { jam: 'Jam 5–6 • 10:45–12:15', kelas: 'XI IPA 1', mapel: 'Matematika Wajib', ruang: 'Ruang 203 • 35 Siswa', status: 'Selesai' }
      ],
      selasa: [
        { jam: 'Jam 1–2 • 07:15–08:45', kelas: 'X IPA 1', mapel: 'Matematika Wajib', ruang: 'Ruang 201 • 36 Siswa', status: 'Sudah Absen' },
        { jam: 'Jam 3–4 • 09:00–10:30', kelas: 'XI IPA 2', mapel: 'Matematika Wajib', ruang: 'Ruang 204 • 34 Siswa', status: 'Berlangsung' },
        { jam: 'Jam 5–6 • 10:45–12:15', kelas: 'X IPA 3', mapel: 'Matematika Wajib', ruang: 'Ruang 202 • 35 Siswa', status: 'Berikutnya' }
      ],
      rabu: [
        { jam: 'Jam 3–4 • 09:00–10:30', kelas: 'XI IPA 2', mapel: 'Matematika Peminatan', ruang: 'Ruang 204 • 34 Siswa', status: 'Terjadwal' }
      ],
      kamis: [
        { jam: 'Jam 1–2 • 07:15–08:45', kelas: 'XI IPA 2', mapel: 'Matematika Peminatan', ruang: 'Ruang 204 • 34 Siswa', status: 'Terjadwal' },
        { jam: 'Jam 3–4 • 09:00–10:30', kelas: 'X IPA 1', mapel: 'Matematika Wajib', ruang: 'Ruang 201 • 36 Siswa', status: 'Terjadwal' }
      ],
      jumat: [
        { jam: 'Jam 1–2 • 07:15–08:45', kelas: 'XII IPA 1', mapel: 'Matematika Peminatan', ruang: 'Ruang 301 • 32 Siswa', status: 'Terjadwal' }
      ]
    };

    function selectTeacherDay(day) {
      document.querySelectorAll('.t-day-btn').forEach(btn => {
        const active = btn.dataset.day === day;
        btn.className = active
          ? 't-day-btn py-2 rounded-lg font-label text-label-sm bg-primary text-on-primary cursor-pointer'
          : 't-day-btn py-2 rounded-lg font-label text-label-sm text-on-surface-subtle cursor-pointer';
      });
      document.getElementById('teacher-schedule-list').innerHTML = T_DATA[day].map(item => {
        const isCurrent = item.status === 'Berlangsung';
        const isDone = item.status === 'Sudah Absen' || item.status === 'Selesai';
        const badgeClass = isCurrent
          ? 'bg-warning-soft text-on-warning-soft'
          : (isDone ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle');
        return `
          <article class="bg-surface rounded-xl p-4 ${isCurrent ? 'border-2 border-primary' : 'border border-border'} shadow-sm flex flex-col gap-3">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="font-mono text-mono-sm text-on-surface-subtle">${item.jam}</span>
                <h2 class="font-headline text-title-md text-text-primary mt-0.5">${item.kelas} — ${item.mapel}</h2>
                <p class="font-body text-label-sm text-on-surface-subtle">${item.ruang}</p>
              </div>
              <span class="px-2.5 py-1 rounded-full font-label text-label-sm shrink-0 ${badgeClass}">${item.status}</span>
            </div>
            ${isCurrent ? `
              <a href="../sims-guru-absensi-mobile/SimsGuruAbsensiMobile.html" class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-md inline-flex items-center justify-center gap-2">
                <i data-lucide="calendar-check" class="w-4 h-4"></i> Input Absensi Sekarang
              </a>
            ` : ''}
          </article>
        `;
      }).join('');
      lucide.createIcons();
    }

    selectTeacherDay('selasa');
    lucide.createIcons();
  </script>



  </div>
</template>
<script setup>
// Generated from design sims_guru_jadwal_mengajar_mobile
</script>
