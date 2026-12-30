<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Bar -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Jadwal Pelajaran — {{ className }}</h1>
        <p class="font-body text-body-sm text-text-secondary">{{ academicSubtitle }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <select
          v-model="selectedSemester"
          @change="fetchSchedules"
          aria-label="Filter Semester"
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Semester</option>
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>
        <button
          type="button"
          @click="printSchedule"
          class="px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Printer class="w-4 h-4" />
          <span>Cetak Jadwal</span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat jadwal pelajaran...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat Jadwal</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="fetchSchedules"
        class="px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- Ringkasan Hari Ini -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-primary-soft">Pelajaran Saat Ini</span>
          <span class="font-headline text-title-lg text-text-primary truncate">
            {{ currentSession ? currentSession.subject?.name || 'Mapel' : 'Tidak Ada Sesi' }}
          </span>
          <span class="font-body text-body-sm text-on-primary-soft truncate">
            {{ currentSession ? `${currentSession.startTime}–${currentSession.endTime} • ${currentSession.teacher?.name || '-'}` : `Hari ${todayDisplay}` }}
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Pelajaran Berikutnya</span>
          <span class="font-headline text-title-lg text-text-primary truncate">
            {{ nextSession ? nextSession.subject?.name || 'Mapel' : 'Selesai Hari Ini' }}
          </span>
          <span class="font-body text-body-sm text-text-secondary truncate">
            {{ nextSession ? `${nextSession.startTime}–${nextSession.endTime} • ${nextSession.teacher?.name || '-'}` : 'Tidak ada sesi tersisa hari ini' }}
          </span>
        </article>
        <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-success-soft">Total Jadwal Mingguan</span>
          <span class="font-headline text-title-lg text-text-primary tabular-nums">{{ schedules.length }} Sesi / Minggu</span>
          <span class="font-body text-body-sm text-on-success-soft">{{ uniqueSubjectCount }} Mata Pelajaran</span>
        </article>
      </section>

      <!-- Jadwal Mingguan Lengkap -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Jadwal Mingguan</h2>
            <p class="font-body text-body-sm text-text-secondary">Dilengkapi nama guru pengampu dan jam pelajaran resmi.</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm self-start">
            Data Server Aktif
          </span>
        </div>

        <div v-if="timeRows.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4 whitespace-nowrap">Waktu</th>
                <th v-for="day in visibleDays" :key="day.key" class="py-3 px-4 whitespace-nowrap">
                  {{ day.label }}{{ day.key === todayKey ? ' (Hari Ini)' : '' }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="row in timeRows" :key="row.timeKey">
                <td class="py-3.5 px-4 font-mono text-mono-sm text-text-secondary whitespace-nowrap align-top">
                  {{ row.timeKey }}
                </td>
                <td
                  v-for="day in visibleDays"
                  :key="day.key"
                  class="py-3.5 px-4 align-top"
                  :class="day.key === todayKey ? 'bg-primary-soft/30' : ''"
                >
                  <template v-if="row.cells[day.key]">
                    <p class="font-label text-label-md" :class="day.key === todayKey ? 'text-primary' : 'text-text-primary'">
                      {{ row.cells[day.key].subject?.name || 'Mata Pelajaran' }}
                    </p>
                    <p class="text-label-sm text-text-secondary">
                      {{ row.cells[day.key].teacher?.name || '-' }}
                    </p>
                  </template>
                  <span v-else class="text-text-muted text-label-sm">—</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="p-12 text-center font-body text-body-sm text-text-secondary">
          Belum ada jadwal pelajaran yang dipublikasikan untuk filter ini.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { Printer } from 'lucide-vue-next'
import { getStudentSchedules } from '../../services/api/siswaPortal'

const ctx = inject('siswaContext')

const schedules = ref([])
const loading = ref(true)
const error = ref('')
const selectedSemester = ref('')

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const now = new Date()
const todayKey = dayKeys[now.getDay()]
const todayDisplay = todayKey.charAt(0).toUpperCase() + todayKey.slice(1)

const className = computed(() => {
  return (
    ctx.portalData.value?.class?.name ||
    schedules.value[0]?.class?.name ||
    'Kelas Siswa'
  )
})

const academicSubtitle = computed(() => {
  const ay = ctx.portalData.value?.academicYear || schedules.value[0]?.academicYear
  if (ay?.year) {
    const sem = selectedSemester.value || ay.activeSemester
    return `Tahun Ajaran ${ay.year}${sem ? ` • Semester ${sem === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''}`
  }
  return 'Jadwal pelajaran aktif kelas Anda'
})

const uniqueSubjectCount = computed(() => {
  const ids = new Set(schedules.value.map((s) => s.subjectId || s.subject?.id || s.subject?.name).filter(Boolean))
  return ids.size
})

const visibleDays = computed(() => {
  const base = [
    { key: 'senin', label: 'Senin' },
    { key: 'selasa', label: 'Selasa' },
    { key: 'rabu', label: 'Rabu' },
    { key: 'kamis', label: 'Kamis' },
    { key: 'jumat', label: 'Jumat' },
  ]
  const hasSaturday = schedules.value.some((s) => String(s.day || '').toLowerCase() === 'sabtu')
  if (hasSaturday) base.push({ key: 'sabtu', label: 'Sabtu' })
  return base
})

function timeToMinutes(t) {
  if (!t) return -1
  const [h, m] = String(t).split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

const timeRows = computed(() => {
  const map = new Map()
  for (const sch of schedules.value) {
    const timeKey = `${sch.startTime || '--:--'}–${sch.endTime || '--:--'}`
    if (!map.has(timeKey)) {
      map.set(timeKey, {
        timeKey,
        sortKey: timeToMinutes(sch.startTime),
        cells: {},
      })
    }
    const day = String(sch.day || '').toLowerCase()
    map.get(timeKey).cells[day] = sch
  }
  return [...map.values()].sort((a, b) => a.sortKey - b.sortKey)
})

const todaySorted = computed(() => {
  return schedules.value
    .filter((s) => String(s.day || '').toLowerCase() === todayKey)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
})

const currentSession = computed(() => {
  const cur = now.getHours() * 60 + now.getMinutes()
  return (
    todaySorted.value.find((s) => {
      const start = timeToMinutes(s.startTime)
      const end = timeToMinutes(s.endTime)
      return start !== -1 && end !== -1 && cur >= start && cur <= end
    }) || null
  )
})

const nextSession = computed(() => {
  const cur = now.getHours() * 60 + now.getMinutes()
  return todaySorted.value.find((s) => timeToMinutes(s.startTime) > cur) || null
})

async function fetchSchedules() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (selectedSemester.value) params.semester = selectedSemester.value
    const res = await getStudentSchedules(params)
    schedules.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal pelajaran.'
  } finally {
    loading.value = false
  }
}

function printSchedule() {
  window.print()
}

onMounted(fetchSchedules)
</script>
