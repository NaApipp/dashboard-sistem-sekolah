<script setup>
import { computed, ref } from 'vue'

const activeFilter = ref('all')
const searchQuery = ref('')
const toastMessage = ref('')
const detailTeacher = ref(null)
let toastTimer = null

const teachers = ref([
  {
    id: 1,
    name: 'Ratna Dewi, S.Pd',
    subject: 'Matematika • 6 Kelas',
    attendance: 100,
    grades: 100,
    journal: 100,
    lastActive: 'Hari ini, 08:42',
    status: 'complete',
    statusLabel: 'Lengkap',
    reminded: false,
  },
  {
    id: 2,
    name: 'Ahmad Fauzi, M.Pd',
    subject: 'Bahasa Indonesia • 5 Kelas',
    attendance: 100,
    grades: 100,
    journal: 96,
    lastActive: 'Hari ini, 09:15',
    status: 'complete',
    statusLabel: 'Lengkap',
    reminded: false,
  },
  {
    id: 3,
    name: 'Budi Santoso, S.Si',
    subject: 'Informatika • 6 Kelas',
    attendance: 94,
    grades: 82,
    journal: 90,
    lastActive: 'Hari ini, 07:55',
    status: 'progress',
    statusLabel: 'Dalam Proses',
    reminded: false,
  },
  {
    id: 4,
    name: 'Hendra Gunawan, S.E',
    subject: 'Ekonomi • 4 Kelas',
    attendance: 72,
    grades: 50,
    journal: 65,
    lastActive: '2 hari lalu',
    status: 'pending',
    statusLabel: 'Perlu Tindak Lanjut',
    reminded: false,
  },
  {
    id: 5,
    name: 'Siti Aminah, S.Pd',
    subject: 'Ekonomi & Akuntansi • 4 Kelas',
    attendance: 78,
    grades: 58,
    journal: 70,
    lastActive: 'Kemarin, 15:20',
    status: 'pending',
    statusLabel: 'Perlu Tindak Lanjut',
    reminded: false,
  },
])

const counts = computed(() => ({
  all: teachers.value.length,
  complete: teachers.value.filter((t) => t.status === 'complete').length,
  progress: teachers.value.filter((t) => t.status === 'progress').length,
  pending: teachers.value.filter((t) => t.status === 'pending').length,
}))

const filteredTeachers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return teachers.value.filter((t) => {
    const matchStatus = activeFilter.value === 'all' || t.status === activeFilter.value
    const matchText = !q || `${t.name} ${t.subject}`.toLowerCase().includes(q)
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

function remindAll() {
  const pendingCount = counts.value.pending
  teachers.value.forEach((t) => {
    if (t.status === 'pending') t.reminded = true
  })
  showToast(`Pengingat massal dikirim ke ${pendingCount} guru yang belum lengkap.`)
}

function remindTeacher(teacher) {
  teacher.reminded = true
  showToast(`Pengingat input nilai dikirim ke ${teacher.name}`)
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Kelengkapan Input Guru</h1>
        <p class="text-xs text-slate-500">Kepatuhan Input Absensi, Nilai Akademik &amp; Jurnal • Semester Ganjil TA 2026/2027</p>
      </div>
      <button
        type="button"
        class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
        @click="remindAll"
      >
        Ingatkan Semua
      </button>
    </header>

    <section aria-label="Ringkasan KPI Kelengkapan Guru" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Guru Aktif</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">78 Guru</span>
        <span class="text-xs text-slate-500">42 Wali Kelas &amp; Mapel</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Input Lengkap (100%)</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">62 Guru</span>
        <span class="text-xs text-green-800">79,5% siap cetak rapor</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Dalam Proses</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">11 Guru</span>
        <span class="text-xs text-blue-800">Progres 75% – 99%</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Perlu Tindak Lanjut</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">5 Guru</span>
        <span class="text-xs text-amber-800">Progres &lt; 75%</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: `Semua (${counts.all})` },
            { key: 'complete', label: `Lengkap (${counts.complete})` },
            { key: 'progress', label: `Dalam Proses (${counts.progress})` },
            { key: 'pending', label: `Perlu Tindak Lanjut (${counts.pending})` },
          ]"
          :key="tab.key"
          type="button"
          class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors"
          :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Cari nama guru atau mapel..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      >
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Nama Guru &amp; Mapel</th>
              <th class="px-4 py-3 text-center">Input Absensi</th>
              <th class="px-4 py-3 text-center">Input Nilai</th>
              <th class="px-4 py-3 text-center">Jurnal KBM</th>
              <th class="px-4 py-3">Aktif Terakhir</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="t in filteredTeachers" :key="t.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ t.name }}</p>
                <p class="text-xs text-slate-500">{{ t.subject }}</p>
              </td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="t.attendance === 100 ? 'text-green-700 font-semibold' : 'text-slate-700'">{{ t.attendance }}%</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="t.grades === 100 ? 'text-green-700 font-semibold' : t.grades < 75 ? 'text-amber-700 font-semibold' : 'text-slate-700'">{{ t.grades }}%</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="t.journal === 100 ? 'text-green-700 font-semibold' : 'text-slate-700'">{{ t.journal }}%</td>
              <td class="px-4 py-3.5 text-xs text-slate-500 tabular-nums">{{ t.lastActive }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="t.status === 'complete' ? 'bg-green-100 text-green-800' : t.status === 'progress' ? 'bg-blue-50 text-blue-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ t.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  v-if="t.status === 'pending'"
                  type="button"
                  class="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer"
                  :class="t.reminded ? 'bg-green-100 text-green-800' : 'bg-blue-600 text-white hover:bg-blue-700'"
                  @click="remindTeacher(t)"
                >
                  {{ t.reminded ? 'Terkirim ✓' : 'Ingatkan' }}
                </button>
                <button
                  v-else
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="detailTeacher = t"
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
      v-if="detailTeacher"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailTeacher = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-md w-full p-5 shadow-xl flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-slate-900">{{ detailTeacher.name }}</h2>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailTeacher = null">Tutup</button>
        </div>
        <p class="text-xs text-slate-500">{{ detailTeacher.subject }} • Aktif {{ detailTeacher.lastActive }}</p>
        <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div><p class="text-xs text-slate-500">Absensi</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.attendance }}%</p></div>
          <div><p class="text-xs text-slate-500">Nilai</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.grades }}%</p></div>
          <div><p class="text-xs text-slate-500">Jurnal</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.journal }}%</p></div>
        </div>
      </div>
    </div>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
