<script setup>
import { computed, ref } from 'vue'

const selectedDate = ref('2026-12-27')
const activeFilter = ref('all')
const searchQuery = ref('')
const toastMessage = ref('')
let toastTimer = null

const journals = ref([
  { id: 1, classroom: 'XI IPA 2', slot: 'Jam 1–2 (07:15)', subject: 'Matematika', teacher: 'Ratna Dewi, S.Pd', topic: 'Persamaan Trigonometri & Penerapannya', note: 'Tatap Muka & Diskusi • Kelas kondusif', attendance: '33 / 34', status: 'filled', reminded: false },
  { id: 2, classroom: 'X MIPA 1', slot: 'Jam 1–2 (07:15)', subject: 'Bahasa Indonesia', teacher: 'Budi Santoso, S.Pd', topic: 'Teks Laporan Hasil Observasi', note: 'Latihan Soal Mandiri • 36 siswa aktif', attendance: '36 / 36', status: 'filled', reminded: false },
  { id: 3, classroom: 'XI IPS 1', slot: 'Jam 3–4 (09:00)', subject: 'Ekonomi', teacher: 'Siti Aminah, S.Pd', topic: '', note: '', attendance: '34 / 35', status: 'missing', reminded: false },
  { id: 4, classroom: 'XII IPA 1', slot: 'Jam 5–6 (10:45)', subject: 'Fisika', teacher: 'Drs. Hendra Wijaya', topic: 'Induksi Elektromagnetik & Hukum Faraday', note: 'Praktikum / Proyek • Lab Fisika', attendance: '32 / 32', status: 'filled', reminded: false },
  { id: 5, classroom: 'XII IPS 2', slot: 'Jam 7–8 (13:00)', subject: 'Sejarah Indonesia', teacher: 'Dian Permata, M.Pd', topic: '', note: '', attendance: '31 / 34', status: 'missing', reminded: false },
])

const filteredJournals = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return journals.value.filter((j) => {
    const matchStatus = activeFilter.value === 'all' || j.status === activeFilter.value
    const matchText = !q || `${j.classroom} ${j.subject} ${j.teacher} ${j.topic}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2600)
}

function remindJournal(item) {
  item.reminded = true
  showToast(`Pengingat pengisian jurnal dikirim ke ${item.teacher}`)
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Jurnal Mengajar &amp; KBM Harian</h1>
        <p class="text-xs text-slate-500">Semester Ganjil TA 2026/2027 • Tersinkron Real-time dari Absensi Guru</p>
      </div>
      <div class="flex items-center gap-2.5">
        <input
          v-model="selectedDate"
          type="date"
          class="hidden sm:block rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        >
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="showToast(`Rekap jurnal mengajar (${selectedDate}) siap diunduh.`)"
        >
          Ekspor Rekap
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan Jurnal Mengajar" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Sesi KBM Hari Ini</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">128 Sesi</span>
        <span class="text-xs text-slate-500">42 Rombel Aktif</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Jurnal &amp; Materi Terisi</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">114 Sesi</span>
        <span class="text-xs text-green-800">89,1% Lengkap</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Belum Mengisi Jurnal</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">14 Sesi</span>
        <span class="text-xs text-amber-800">Perlu Tindak Lanjut</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Rata-rata Kehadiran</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">96,4%</span>
        <span class="text-xs text-slate-500">Sinkron Data TU</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: 'Semua (128)' },
            { key: 'filled', label: 'Sudah Mengisi (114)' },
            { key: 'missing', label: 'Belum Mengisi (14)' },
          ]"
          :key="tab.key"
          type="button"
          class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
          :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Cari guru, mapel, atau kelas..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      >
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Jam &amp; Kelas</th>
              <th class="px-4 py-3">Mata Pelajaran &amp; Guru</th>
              <th class="px-4 py-3">Topik / Materi Hari Ini</th>
              <th class="px-4 py-3">Kehadiran</th>
              <th class="px-4 py-3">Status Jurnal</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="j in filteredJournals" :key="j.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ j.classroom }}</p>
                <p class="font-mono text-xs text-slate-500">{{ j.slot }}</p>
              </td>
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ j.subject }}</p>
                <p class="text-xs text-slate-500">{{ j.teacher }}</p>
              </td>
              <td class="px-4 py-3.5">
                <template v-if="j.status === 'filled'">
                  <p class="text-slate-900">{{ j.topic }}</p>
                  <p class="text-xs text-slate-500">{{ j.note }}</p>
                </template>
                <span v-else class="text-slate-500 italic">— Belum ada input materi —</span>
              </td>
              <td class="px-4 py-3.5 font-mono text-xs tabular-nums">{{ j.attendance }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="j.status === 'filled' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ j.status === 'filled' ? 'Terisi' : 'Belum Diisi' }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  v-if="j.status === 'missing'"
                  type="button"
                  class="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer"
                  :class="j.reminded ? 'bg-green-100 text-green-800' : 'bg-blue-600 text-white hover:bg-blue-700'"
                  @click="remindJournal(j)"
                >
                  {{ j.reminded ? 'Terkirim ✓' : 'Ingatkan' }}
                </button>
                <button
                  v-else
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="showToast(`Detail jurnal ${j.subject} ${j.classroom} dibuka.`)"
                >
                  Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
