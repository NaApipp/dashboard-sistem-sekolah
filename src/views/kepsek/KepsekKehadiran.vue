<script setup>
import { computed, inject, reactive, ref, onMounted } from 'vue'
import { getPrincipalAttendances } from '../../services/api/kepsek'

const ctx = inject('kepsekContext')

const records = ref([])
const loading = ref(true)
const error = ref('')
const activeFilter = ref('all')
const searchQuery = ref('')

const dateFilters = reactive({
  startDate: '',
  endDate: '',
})

const attendanceToday = computed(() => ctx.summary.value?.attendanceToday || { hadir: 0, izin: 0, sakit: 0, alpa: 0, total: 0 })
const activeStudentsCount = computed(() => ctx.summary.value?.counts?.activeStudents ?? 0)

const overallRate = computed(() => {
  if (records.value.length === 0) return null
  const hadir = records.value.filter((r) => String(r.status).toLowerCase() === 'hadir').length
  return (hadir / records.value.length) * 100
})

const gradeStats = computed(() => {
  const map = new Map()
  for (const r of records.value) {
    const grade = r.class?.grade || 'Lainnya'
    if (!map.has(grade)) map.set(grade, { grade, hadir: 0, total: 0, classes: new Set() })
    const g = map.get(grade)
    g.total += 1
    if (String(r.status).toLowerCase() === 'hadir') g.hadir += 1
    if (r.class?.name) g.classes.add(r.class.name)
  }
  return [...map.values()]
    .map((g) => ({
      grade: g.grade,
      classCount: g.classes.size,
      rate: g.total ? (g.hadir / g.total) * 100 : 0,
    }))
    .sort((a, b) => String(a.grade).localeCompare(String(b.grade)))
})

const lowestClasses = computed(() => {
  const map = new Map()
  for (const r of records.value) {
    const clsName = r.class?.name || 'Tanpa Kelas'
    if (!map.has(clsName)) map.set(clsName, { name: clsName, hadir: 0, total: 0 })
    const c = map.get(clsName)
    c.total += 1
    if (String(r.status).toLowerCase() === 'hadir') c.hadir += 1
  }
  return [...map.values()]
    .map((c) => ({
      name: c.name,
      total: c.total,
      rate: c.total ? (c.hadir / c.total) * 100 : 0,
    }))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 3)
})

const studentSummaries = computed(() => {
  const map = new Map()
  for (const r of records.value) {
    const id = r.studentId || r.student?.id || r.student?.name
    if (!id) continue
    if (!map.has(id)) {
      map.set(id, {
        id,
        name: r.student?.name || 'Siswa',
        nisn: r.student?.nisn || '-',
        classroom: r.class?.name || '-',
        hadir: 0,
        sakit: 0,
        izin: 0,
        alpa: 0,
      })
    }
    const s = map.get(id)
    const st = String(r.status || '').toLowerCase()
    if (st in s) s[st] += 1
  }
  return [...map.values()]
    .filter((s) => s.alpa > 0 || s.sakit > 0 || s.izin > 0)
    .map((s) => ({
      ...s,
      status: s.alpa >= 3 ? 'warning' : 'normal',
      statusLabel: s.alpa >= 3 ? 'Perlu Perhatian' : 'Pantauan',
    }))
    .sort((a, b) => b.alpa - a.alpa || b.sakit + b.izin - (a.sakit + a.izin))
})

const warningCount = computed(() => studentSummaries.value.filter((s) => s.status === 'warning').length)

const filteredStudents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return studentSummaries.value.filter((s) => {
    const matchStatus = activeFilter.value === 'all' || s.status === activeFilter.value
    const matchText = !q || `${s.name} ${s.nisn} ${s.classroom}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

async function fetchAttendances() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 100 }
    if (dateFilters.startDate) params.startDate = dateFilters.startDate
    if (dateFilters.endDate) params.endDate = dateFilters.endDate
    const res = await getPrincipalAttendances(params)
    records.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat data kehadiran.'
  } finally {
    loading.value = false
  }
}

function resetDates() {
  dateFilters.startDate = ''
  dateFilters.endDate = ''
  fetchAttendances()
}

function printPage() {
  window.print()
}

onMounted(fetchAttendances)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Ringkasan Kehadiran Sekolah</h1>
        <p class="text-xs text-slate-500">Data presensi dari API tenant • Mode Baca Saja</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <input v-model="dateFilters.startDate" @change="fetchAttendances" type="date" class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-2.5" />
        <input v-model="dateFilters.endDate" @change="fetchAttendances" type="date" class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-2.5" />
        <button
          v-if="dateFilters.startDate || dateFilters.endDate"
          type="button"
          class="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 hover:bg-slate-100 cursor-pointer"
          @click="resetDates"
        >
          Reset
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

    <div v-if="loading" class="p-12 bg-white border border-slate-200 rounded-xl text-center text-sm text-slate-500">
      Memuat data kehadiran...
    </div>

    <div v-else-if="error" class="p-6 bg-white border border-red-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-red-700">{{ error }}</p>
      <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchAttendances">
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <section aria-label="Ringkasan KPI Kehadiran" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Rata-rata Kehadiran</span>
          <span class="text-3xl font-bold text-blue-600 tabular-nums">
            {{ overallRate !== null ? `${overallRate.toFixed(1).replace('.', ',')}%` : '-' }}
          </span>
          <span class="text-xs text-slate-500">Dari {{ records.length }} catatan</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Siswa Hadir Hari Ini</span>
          <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ attendanceToday.hadir }}</span>
          <span class="text-xs text-slate-500">Dari {{ activeStudentsCount }} siswa aktif</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Perlu Perhatian (Alfa ≥ 3x)</span>
          <span class="text-3xl font-bold text-red-700 tabular-nums">{{ warningCount }} Siswa</span>
          <span class="text-xs text-amber-800">Berdasarkan filter aktif</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Total Presensi Hari Ini</span>
          <span class="text-3xl font-bold text-green-700 tabular-nums">{{ attendanceToday.total }}</span>
          <span class="text-xs text-slate-500">
            Izin {{ attendanceToday.izin }} • Sakit {{ attendanceToday.sakit }} • Alpa {{ attendanceToday.alpa }}
          </span>
        </article>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <h2 class="font-semibold text-base text-slate-900">Kehadiran per Tingkat Kelas</h2>
          <div v-if="gradeStats.length > 0" class="flex flex-col gap-3.5">
            <div v-for="g in gradeStats" :key="g.grade" class="flex flex-col gap-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-medium text-slate-900">Kelas {{ g.grade }} ({{ g.classCount }} Rombel)</span>
                <span class="font-mono font-semibold tabular-nums" :class="g.rate >= 95 ? 'text-green-700' : 'text-blue-600'">
                  {{ g.rate.toFixed(1).replace('.', ',') }}%
                </span>
              </div>
              <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  class="h-full rounded-full"
                  :class="g.rate >= 95 ? 'bg-green-700' : 'bg-blue-600'"
                  :style="{ width: `${Math.min(100, g.rate)}%` }"
                />
              </div>
            </div>
          </div>
          <p v-else class="text-sm text-slate-500">Belum ada data kehadiran per tingkat.</p>
        </article>

        <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold text-base text-slate-900">Rombel Kehadiran Terendah</h2>
            <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">Pantauan</span>
          </div>
          <div v-if="lowestClasses.length > 0" class="divide-y divide-slate-200">
            <div v-for="(cls, idx) in lowestClasses" :key="cls.name" class="py-2.5 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-slate-900">{{ idx + 1 }}. {{ cls.name }}</p>
                <p class="text-xs text-slate-500">{{ cls.total }} catatan presensi</p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums" :class="cls.rate < 90 ? 'text-red-700' : 'text-amber-700'">
                {{ cls.rate.toFixed(1).replace('.', ',') }}%
              </span>
            </div>
          </div>
          <p v-else class="text-sm text-slate-500">Belum ada data rombel.</p>
        </article>
      </section>

      <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="tab in [
              { key: 'all', label: `Semua (${studentSummaries.length})` },
              { key: 'warning', label: `Perlu Perhatian (${warningCount})` },
              { key: 'normal', label: `Pantauan (${studentSummaries.length - warningCount})` },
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
          placeholder="Cari siswa atau kelas..."
          class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
        />
      </section>

      <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div class="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 class="font-semibold text-sm text-slate-900">Daftar Siswa dengan Ketidakhadiran</h2>
          <span class="text-xs text-slate-500">Sinkron dari Absensi Harian</span>
        </div>
        <div v-if="filteredStudents.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
                <th class="px-4 py-3">Nama Siswa</th>
                <th class="px-4 py-3">Kelas</th>
                <th class="px-4 py-3 text-center">Sakit</th>
                <th class="px-4 py-3 text-center">Izin</th>
                <th class="px-4 py-3 text-center">Alfa</th>
                <th class="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-sm">
              <tr v-for="s in filteredStudents" :key="s.id" class="hover:bg-slate-50">
                <td class="px-4 py-3.5">
                  <p class="font-medium text-slate-900">{{ s.name }}</p>
                  <p class="font-mono text-xs text-slate-500">{{ s.nisn }}</p>
                </td>
                <td class="px-4 py-3.5">{{ s.classroom }}</td>
                <td class="px-4 py-3.5 text-center tabular-nums">{{ s.sakit }}</td>
                <td class="px-4 py-3.5 text-center tabular-nums">{{ s.izin }}</td>
                <td class="px-4 py-3.5 text-center tabular-nums" :class="s.alpa >= 3 ? 'font-semibold text-red-700' : 'text-slate-700'">
                  {{ s.alpa }}
                </td>
                <td class="px-4 py-3.5">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="s.status === 'warning' ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-800'"
                  >
                    {{ s.statusLabel }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-sm text-slate-500">
          Tidak ada siswa dengan ketidakhadiran pada filter ini.
        </div>
      </article>
    </template>
  </div>
</template>
