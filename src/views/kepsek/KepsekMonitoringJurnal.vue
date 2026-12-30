<script setup>
import { computed, ref, onMounted } from 'vue'
import { getPrincipalJournals, getPrincipalSchedules } from '../../services/api/kepsek'

function todayIso() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const selectedDate = ref(todayIso())
const activeFilter = ref('all')
const searchQuery = ref('')
const journals = ref([])
const schedules = ref([])
const loading = ref(true)
const error = ref('')
const detailItem = ref(null)

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']

const selectedDayKey = computed(() => {
  const d = new Date(`${selectedDate.value}T00:00:00`)
  if (Number.isNaN(d.getTime())) return ''
  return dayKeys[d.getDay()]
})

const combinedRows = computed(() => {
  const journalBySchedule = new Map()
  const rows = []

  for (const j of journals.value) {
    if (j.scheduleId) journalBySchedule.set(j.scheduleId, j)
    rows.push({
      id: `j-${j.id}`,
      classroom: j.class?.name || '-',
      slot: j.schedule ? `${j.schedule.startTime}–${j.schedule.endTime}` : j.date,
      subject: j.subject?.name || '-',
      teacher: j.teacher?.name || '-',
      topic: j.topic || '',
      notes: j.notes || '',
      date: j.date,
      status: 'filled',
    })
  }

  for (const s of schedules.value) {
    if (!journalBySchedule.has(s.id)) {
      rows.push({
        id: `s-${s.id}`,
        classroom: s.class?.name || '-',
        slot: `${s.startTime || '--:--'}–${s.endTime || '--:--'}`,
        subject: s.subject?.name || '-',
        teacher: s.teacher?.name || '-',
        topic: '',
        notes: '',
        date: selectedDate.value,
        status: 'missing',
      })
    }
  }

  return rows.sort((a, b) => a.slot.localeCompare(b.slot))
})

const counts = computed(() => ({
  all: combinedRows.value.length,
  filled: combinedRows.value.filter((r) => r.status === 'filled').length,
  missing: combinedRows.value.filter((r) => r.status === 'missing').length,
  teachers: new Set(journals.value.map((j) => j.teacherId || j.teacher?.id).filter(Boolean)).size,
}))

const filteredRows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return combinedRows.value.filter((r) => {
    const matchStatus = activeFilter.value === 'all' || r.status === activeFilter.value
    const matchText = !q || `${r.classroom} ${r.subject} ${r.teacher} ${r.topic}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const schParams = { limit: 100 }
    if (selectedDayKey.value && selectedDayKey.value !== 'minggu') {
      schParams.day = selectedDayKey.value
    }
    const [jRes, sRes] = await Promise.all([
      getPrincipalJournals({ date: selectedDate.value, limit: 100 }),
      selectedDayKey.value === 'minggu' ? Promise.resolve([]) : getPrincipalSchedules(schParams),
    ])
    journals.value = Array.isArray(jRes) ? jRes : jRes?.data || []
    schedules.value = Array.isArray(sRes) ? sRes : sRes?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat data jurnal mengajar.'
  } finally {
    loading.value = false
  }
}

function printPage() {
  window.print()
}

onMounted(fetchData)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Jurnal Mengajar &amp; KBM Harian</h1>
        <p class="text-xs text-slate-500">Perbandingan jadwal hari <span class="capitalize">{{ selectedDayKey }}</span> ({{ selectedDate }}) dengan jurnal guru</p>
      </div>
      <div class="flex items-center gap-2.5 print:hidden">
        <input
          v-model="selectedDate"
          @change="fetchData"
          type="date"
          class="rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        />
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="printPage"
        >
          Cetak Rekap
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan Jurnal Mengajar" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Sesi</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.all }} Sesi</span>
        <span class="text-xs text-slate-500">Jadwal &amp; jurnal tanggal terpilih</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Jurnal Terisi</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ counts.filled }} Sesi</span>
        <span class="text-xs text-green-800">
          {{ counts.all ? ((counts.filled / counts.all) * 100).toFixed(1).replace('.', ',') : '0' }}% lengkap
        </span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Belum Mengisi</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ counts.missing }} Sesi</span>
        <span class="text-xs text-amber-800">Jadwal tanpa jurnal masuk</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Guru Mengisi Jurnal</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ counts.teachers }} Guru</span>
        <span class="text-xs text-slate-500">Pada tanggal {{ selectedDate }}</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: `Semua (${counts.all})` },
            { key: 'filled', label: `Sudah Mengisi (${counts.filled})` },
            { key: 'missing', label: `Belum Mengisi (${counts.missing})` },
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
      />
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-sm text-slate-500">Memuat jurnal mengajar...</div>

      <div v-else-if="error" class="p-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-red-700">{{ error }}</p>
        <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchData">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="filteredRows.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Jam &amp; Kelas</th>
              <th class="px-4 py-3">Mata Pelajaran &amp; Guru</th>
              <th class="px-4 py-3">Topik / Materi</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="j in filteredRows" :key="j.id" class="hover:bg-slate-50">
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
                  <p v-if="j.notes" class="text-xs text-slate-500 line-clamp-1">{{ j.notes }}</p>
                </template>
                <span v-else class="text-slate-500 italic">— Belum ada input materi —</span>
              </td>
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
                  v-if="j.status === 'filled'"
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="detailItem = j"
                >
                  Detail
                </button>
                <span v-else class="text-xs text-slate-400">Menunggu</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Tidak ada jadwal atau jurnal mengajar pada tanggal ini.
      </div>
    </article>

    <div
      v-if="detailItem"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailItem = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-3">
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">{{ detailItem.subject }} — {{ detailItem.classroom }}</h2>
            <p class="text-xs text-slate-500">{{ detailItem.teacher }} • {{ detailItem.date }} ({{ detailItem.slot }})</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailItem = null">
            Tutup
          </button>
        </div>
        <div class="space-y-2 text-sm">
          <div>
            <p class="text-xs font-medium text-slate-500">Topik / Materi</p>
            <p class="text-slate-900">{{ detailItem.topic }}</p>
          </div>
          <div>
            <p class="text-xs font-medium text-slate-500">Catatan</p>
            <p class="text-slate-700">{{ detailItem.notes || 'Tidak ada catatan tambahan.' }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
