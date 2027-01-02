<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import {
  getPrincipalJournals,
  getPrincipalSchedules,
  getPrincipalTeachers,
} from '../../services/api/kepsek'

function todayIso() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const dateMode = ref('all') // 'all' | 'daily' | 'range'
const selectedDate = ref(todayIso())
const startDate = ref(todayIso())
const endDate = ref(todayIso())
const selectedTeacherId = ref('')
const activeFilter = ref('all')
const searchQuery = ref('')

const teachers = ref([])
const journals = ref([])
const schedules = ref([])
const loading = ref(true)
const error = ref('')
const detailItem = ref(null)

let searchTimer = null

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']

const selectedDayKey = computed(() => {
  const d = new Date(`${selectedDate.value}T00:00:00`)
  if (Number.isNaN(d.getTime())) return ''
  return dayKeys[d.getDay()]
})

function normalizeList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

function formatSlot(sch) {
  if (!sch) return '-'
  const start = sch.startTime || ''
  const end = sch.endTime || ''
  if (start && end) return `${start}–${end}`
  return start || end || '-'
}

function formatDateTime(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const combinedRows = computed(() => {
  const journalBySchedule = new Map()
  const rows = []

  for (const j of journals.value) {
    if (j.scheduleId) journalBySchedule.set(String(j.scheduleId), j)
    rows.push({
      id: `j-${j.id}`,
      journalId: j.id,
      classroom: j.class?.name || '-',
      classGrade: j.class?.grade || '',
      classMajor: j.class?.major || '',
      day: j.schedule?.day || '',
      semester: j.schedule?.semester || '',
      slot: formatSlot(j.schedule),
      subject: j.subject?.name || '-',
      subjectCode: j.subject?.code || '',
      teacher: j.teacher?.name || '-',
      teacherNip: j.teacher?.nip || '-',
      topic: j.topic || '-',
      notes: j.notes || '',
      date: j.date || '-',
      createdAt: j.createdAt || null,
      updatedAt: j.updatedAt || null,
      status: 'filled',
    })
  }

  // Bandingkan terhadap jadwal hanya pada mode Harian
  if (dateMode.value === 'daily') {
    for (const s of schedules.value) {
      if (!journalBySchedule.has(String(s.id))) {
        rows.push({
          id: `s-${s.id}`,
          journalId: null,
          classroom: s.class?.name || '-',
          classGrade: s.class?.grade || '',
          classMajor: s.class?.major || '',
          day: s.day || selectedDayKey.value,
          semester: s.semester || '',
          slot: formatSlot(s),
          subject: s.subject?.name || '-',
          subjectCode: s.subject?.code || '',
          teacher: s.teacher?.name || '-',
          teacherNip: s.teacher?.nip || '-',
          topic: '',
          notes: '',
          date: selectedDate.value,
          createdAt: null,
          updatedAt: null,
          status: 'missing',
        })
      }
    }
  }

  return rows.sort((a, b) => {
    const dateCmp = String(b.date || '').localeCompare(String(a.date || ''))
    if (dateCmp !== 0) return dateCmp
    return String(a.slot || '').localeCompare(String(b.slot || ''))
  })
})

const counts = computed(() => ({
  all: combinedRows.value.length,
  filled: combinedRows.value.filter((r) => r.status === 'filled').length,
  missing: combinedRows.value.filter((r) => r.status === 'missing').length,
  teachers: new Set(journals.value.map((j) => j.teacherId || j.teacher?.id).filter(Boolean)).size,
}))

const filteredRows = computed(() => {
  return combinedRows.value.filter((r) => activeFilter.value === 'all' || r.status === activeFilter.value)
})

function setDateMode(mode) {
  dateMode.value = mode
  if (mode !== 'daily' && activeFilter.value === 'missing') {
    activeFilter.value = 'all'
  }
  fetchData()
}

function onSearchInput() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchData, 300)
}

async function fetchTeachers() {
  try {
    const res = await getPrincipalTeachers({ limit: 100 })
    teachers.value = normalizeList(res).sort((a, b) =>
      String(a.name || '').localeCompare(String(b.name || ''), 'id')
    )
  } catch {
    teachers.value = []
  }
}

async function fetchData() {
  loading.value = true
  error.value = ''
  try {
    const journalParams = { limit: 100 }
    if (selectedTeacherId.value) journalParams.teacherId = selectedTeacherId.value
    if (searchQuery.value.trim()) journalParams.search = searchQuery.value.trim()

    if (dateMode.value === 'daily' && selectedDate.value) {
      journalParams.date = selectedDate.value
    } else if (dateMode.value === 'range') {
      if (startDate.value) journalParams.startDate = startDate.value
      if (endDate.value) journalParams.endDate = endDate.value
    }

    const needSchedules = dateMode.value === 'daily' && selectedDayKey.value && selectedDayKey.value !== 'minggu'
    const schParams = { limit: 100, day: selectedDayKey.value }
    if (selectedTeacherId.value) schParams.teacherId = selectedTeacherId.value
    if (searchQuery.value.trim()) schParams.search = searchQuery.value.trim()

    const [jRes, sRes] = await Promise.all([
      getPrincipalJournals(journalParams),
      needSchedules ? getPrincipalSchedules(schParams) : Promise.resolve([]),
    ])

    journals.value = normalizeList(jRes)
    schedules.value = normalizeList(sRes)
  } catch (err) {
    error.value = err?.message || 'Gagal memuat data jurnal mengajar.'
  } finally {
    loading.value = false
  }
}

function printPage() {
  window.print()
}

onMounted(() => {
  fetchTeachers()
  fetchData()
})

onBeforeUnmount(() => {
  clearTimeout(searchTimer)
})
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Jurnal Mengajar &amp; KBM</h1>
        <p class="text-xs text-slate-500">
          <template v-if="dateMode === 'daily'">
            Perbandingan jadwal hari <span class="capitalize">{{ selectedDayKey }}</span> ({{ selectedDate }}) dengan jurnal guru
          </template>
          <template v-else-if="dateMode === 'range'">
            Menampilkan jurnal mengajar rentang {{ startDate || '-' }} s.d. {{ endDate || '-' }}
          </template>
          <!-- <template v-else>
            Menampilkan seluruh jurnal mengajar dari API (<code class="font-mono">GET /journals</code>)
          </template> -->
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <button
          type="button"
          class="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
          @click="fetchData"
        >
          Muat Ulang
        </button>
        <!-- <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="printPage"
        >
          Cetak Rekap
        </button> -->
      </div>
    </header>

    <section aria-label="Ringkasan Jurnal Mengajar" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">
          {{ dateMode === 'daily' ? 'Total Sesi' : 'Total Jurnal' }}
        </span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.all }}</span>
        <span class="text-xs text-slate-500">
          {{ dateMode === 'daily' ? 'Jadwal & jurnal tanggal terpilih' : 'Sesuai filter aktif' }}
        </span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Jurnal Terisi</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ counts.filled }}</span>
        <span class="text-xs text-green-800">
          {{ counts.all ? ((counts.filled / counts.all) * 100).toFixed(1).replace('.', ',') : '0' }}% tercatat
        </span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Belum Mengisi</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">
          {{ dateMode === 'daily' ? counts.missing : '-' }}
        </span>
        <span class="text-xs text-amber-800">
          {{ dateMode === 'daily' ? 'Jadwal tanpa jurnal masuk' : 'Pilih mode Harian untuk cek jadwal' }}
        </span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Guru Mengisi Jurnal</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ counts.teachers }} Guru</span>
        <span class="text-xs text-slate-500">Tercatat pada hasil filter</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-3 print:hidden">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="m in [
              { key: 'all', label: 'Semua Jurnal' },
              { key: 'daily', label: 'Harian (vs Jadwal)' },
              { key: 'range', label: 'Rentang Tanggal' },
            ]"
            :key="m.key"
            type="button"
            class="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors"
            :class="dateMode === m.key ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            @click="setDateMode(m.key)"
          >
            {{ m.label }}
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <input
            v-if="dateMode === 'daily'"
            v-model="selectedDate"
            type="date"
            aria-label="Pilih tanggal"
            class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-2.5"
            @change="fetchData"
          />
          <template v-else-if="dateMode === 'range'">
            <input
              v-model="startDate"
              type="date"
              aria-label="Tanggal mulai"
              class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-2.5"
              @change="fetchData"
            />
            <span class="text-xs text-slate-500">s.d.</span>
            <input
              v-model="endDate"
              type="date"
              aria-label="Tanggal akhir"
              class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-2.5"
              @change="fetchData"
            />
          </template>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="tab in (dateMode === 'daily'
              ? [
                  { key: 'all', label: `Semua (${counts.all})` },
                  { key: 'filled', label: `Sudah Mengisi (${counts.filled})` },
                  { key: 'missing', label: `Belum Mengisi (${counts.missing})` },
                ]
              : [{ key: 'all', label: `Semua (${counts.filled})` }])"
            :key="tab.key"
            type="button"
            class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
            :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            @click="activeFilter = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <select
            v-if="teachers.length > 0"
            v-model="selectedTeacherId"
            aria-label="Filter guru"
            class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 pl-2.5 pr-7"
            @change="fetchData"
          >
            <option value="">Semua Guru</option>
            <option v-for="t in teachers" :key="t.id" :value="t.id">{{ t.name }}</option>
          </select>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Cari topik, guru, NIP, kelas, mapel..."
            class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
            @input="onSearchInput"
          />
        </div>
      </div>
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
              <th class="px-4 py-3">Tanggal &amp; Jadwal</th>
              <th class="px-4 py-3">Kelas</th>
              <th class="px-4 py-3">Mata Pelajaran &amp; Guru</th>
              <th class="px-4 py-3">Topik / Materi</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="j in filteredRows" :key="j.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5 whitespace-nowrap">
                <p class="font-mono text-xs font-medium text-slate-900">{{ j.date }}</p>
                <p class="font-mono text-xs text-slate-500 capitalize">
                  {{ j.day ? `${j.day} • ` : '' }}{{ j.slot }}
                </p>
              </td>
              <td class="px-4 py-3.5 whitespace-nowrap">
                <p class="font-medium text-slate-900">{{ j.classroom }}</p>
                <p v-if="j.semester" class="text-xs text-slate-500 capitalize">Semester {{ j.semester }}</p>
              </td>
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">
                  {{ j.subject }}
                  <span v-if="j.subjectCode" class="font-mono text-[11px] text-slate-400">({{ j.subjectCode }})</span>
                </p>
                <p class="text-xs text-slate-500">
                  {{ j.teacher }}<template v-if="j.teacherNip && j.teacherNip !== '-'"> • NIP {{ j.teacherNip }}</template>
                </p>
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
                  class="whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="j.status === 'filled' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ j.status === 'filled' ? 'Terisi' : 'Belum Diisi' }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right whitespace-nowrap">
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
        Tidak ada data jurnal mengajar sesuai filter yang dipilih.
      </div>
    </article>

    <div
      v-if="detailItem"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailItem = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-3.5">
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">
              {{ detailItem.subject }}
              <span v-if="detailItem.subjectCode" class="font-mono text-xs text-slate-500">({{ detailItem.subjectCode }})</span>
              — {{ detailItem.classroom }}
            </h2>
            <p class="text-xs text-slate-500">
              {{ detailItem.teacher }}<template v-if="detailItem.teacherNip && detailItem.teacherNip !== '-'"> • NIP {{ detailItem.teacherNip }}</template>
            </p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailItem = null">
            Tutup
          </button>
        </div>

        <dl class="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div>
            <dt class="text-slate-500">Tanggal</dt>
            <dd class="font-mono font-medium text-slate-900">{{ detailItem.date }}</dd>
          </div>
          <div>
            <dt class="text-slate-500">Hari &amp; Jam</dt>
            <dd class="font-mono font-medium text-slate-900 capitalize">
              {{ detailItem.day ? `${detailItem.day}, ` : '' }}{{ detailItem.slot }}
            </dd>
          </div>
          <div>
            <dt class="text-slate-500">Kelas</dt>
            <dd class="font-medium text-slate-900">
              {{ detailItem.classroom }}
              <template v-if="detailItem.semester"> • Semester {{ detailItem.semester }}</template>
            </dd>
          </div>
          <div>
            <dt class="text-slate-500">Diperbarui</dt>
            <dd class="text-slate-900">{{ formatDateTime(detailItem.updatedAt || detailItem.createdAt) }}</dd>
          </div>
        </dl>

        <div class="space-y-2 text-sm">
          <div>
            <p class="text-xs font-medium text-slate-500">Topik / Materi</p>
            <p class="text-slate-900">{{ detailItem.topic }}</p>
          </div>
          <div>
            <p class="text-xs font-medium text-slate-500">Catatan</p>
            <p class="text-slate-700 whitespace-pre-line">{{ detailItem.notes || 'Tidak ada catatan tambahan.' }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
