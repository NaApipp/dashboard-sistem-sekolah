<template>
  <div class="flex flex-col gap-5">
    <!-- Action Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Jadwal Pelajaran — {{ className }}</h1>
        <p class="font-body text-body-sm text-text-secondary">{{ academicSubtitle }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <select
          v-model="selectedSemester"
          @change="fetchSchedules"
          aria-label="Filter Semester"
          class="rounded-full border border-border bg-surface px-3.5 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Semester</option>
          <option value="ganjil">Ganjil</option>
          <option value="genap">Genap</option>
        </select>
        <button
          type="button"
          @click="printSchedule"
          class="px-3.5 py-1.5 rounded-full bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Printer class="w-4 h-4" />
          <span>Cetak</span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-2xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat jadwal pelajaran...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-2xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat Jadwal</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="fetchSchedules"
        class="px-4 py-2 rounded-xl bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- Day Selector Pills (matching Stitch mobile tabs) -->
      <section class="bg-surface border border-border rounded-2xl p-1.5 shadow-sm flex items-center gap-1 overflow-x-auto print:hidden">
        <button
          v-for="day in visibleDays"
          :key="day.key"
          type="button"
          @click="selectedDay = day.key"
          class="flex-1 min-w-[56px] py-2 px-3 rounded-xl font-label text-label-sm transition-colors cursor-pointer text-center"
          :class="selectedDay === day.key ? 'bg-primary text-on-primary shadow-sm' : 'text-text-secondary hover:bg-surface-subtle'"
        >
          {{ day.short }}
        </button>
      </section>

      <!-- Dark Navy Selected Day Hero Card -->
      <section class="bg-secondary text-on-secondary rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4 print:hidden">
        <div class="min-w-0">
          <h2 class="font-headline text-title-lg text-on-secondary capitalize">
            {{ selectedDayLabel }}{{ selectedDay === todayKey ? ' (Hari Ini)' : '' }}
          </h2>
          <p class="font-body text-body-sm text-slate-300 mt-0.5">
            {{ selectedDaySchedules.length }} Mata Pelajaran
            <template v-if="selectedDayTimeSpan"> • {{ selectedDayTimeSpan }}</template>
          </p>
        </div>
        <span class="px-3 py-1 rounded-full bg-primary/25 text-accent font-mono text-mono-sm shrink-0">
          {{ selectedDaySchedules.length }} Sesi
        </span>
      </section>

      <!-- Selected Day Session Cards -->
      <section class="flex flex-col gap-3 print:hidden">
        <article
          v-for="item in selectedDaySchedules"
          :key="item.id"
          class="bg-surface rounded-2xl p-4 shadow-sm border transition-colors flex flex-col gap-2"
          :class="item.isOngoing ? 'border-primary ring-1 ring-primary/20 bg-primary-soft/15' : 'border-border'"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-mono-sm" :class="item.isOngoing ? 'text-primary font-semibold' : 'text-text-secondary'">
              {{ item.startTime || '--:--' }} – {{ item.endTime || '--:--' }}
            </span>
            <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm" :class="item.statusClass">
              {{ item.statusLabel }}
            </span>
          </div>
          <h3 class="font-headline text-title-md text-text-primary">{{ item.subject?.name || 'Mata Pelajaran' }}</h3>
          <div class="flex items-center justify-between gap-2 font-body text-label-sm text-text-secondary">
            <span>{{ item.subject?.code || `Kelas ${className}` }}</span>
            <span>{{ item.teacher?.name || '-' }}</span>
          </div>
        </article>

        <div
          v-if="selectedDaySchedules.length === 0"
          class="bg-surface border border-dashed border-border rounded-2xl p-8 text-center font-body text-body-sm text-text-secondary"
        >
          Tidak ada jadwal pelajaran pada hari {{ selectedDayLabel }}.
        </div>
      </section>

      <!-- Attendance Shortcut Card -->
      <section class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 print:hidden">
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-10 h-10 rounded-xl bg-success-soft text-success flex items-center justify-center shrink-0">
            <CalendarCheck class="w-5 h-5" />
          </span>
          <div class="min-w-0">
            <p class="font-label text-label-md text-text-primary">Kehadiran: {{ attendanceRateText }}</p>
            <p class="font-body text-label-sm text-text-secondary truncate">
              {{ attSummary.hadir }} Hadir • {{ attSummary.izin }} Izin • {{ attSummary.sakit }} Sakit • {{ attSummary.alpa }} Alpa
            </p>
          </div>
        </div>
        <router-link
          :to="tenantPath('/siswa/absensi')"
          class="px-3.5 py-1.5 rounded-full border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary shrink-0"
        >
          Detail
        </router-link>
      </section>

      <!-- Jadwal Mingguan Lengkap (Desktop & Print) -->
      <section class="hidden md:block print:block bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Tabel Jadwal Mingguan</h2>
            <p class="font-body text-body-sm text-text-secondary">{{ uniqueSubjectCount }} mata pelajaran • {{ schedules.length }} sesi/minggu</p>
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
import { Printer, CalendarCheck } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { getStudentSchedules } from '../../services/api/siswaPortal'

const ctx = inject('siswaContext')

const schedules = ref([])
const loading = ref(true)
const error = ref('')
const selectedSemester = ref('')

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const now = new Date()
const todayKey = dayKeys[now.getDay()]
const selectedDay = ref(todayKey === 'minggu' ? 'senin' : todayKey)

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
    return `TA ${ay.year}${sem ? ` • Semester ${sem === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''}`
  }
  return 'Jadwal pelajaran aktif kelas Anda'
})

const attSummary = computed(() => {
  const s = ctx.portalData.value?.attendanceSummary
  return {
    hadir: s?.hadir ?? 0,
    izin: s?.izin ?? 0,
    sakit: s?.sakit ?? 0,
    alpa: s?.alpa ?? 0,
    total: s?.total ?? 0,
  }
})

const attendanceRateText = computed(() => {
  const s = attSummary.value
  const total = s.total || s.hadir + s.izin + s.sakit + s.alpa
  if (!total) return '0%'
  return `${((s.hadir / total) * 100).toFixed(1).replace('.', ',')}%`
})

const uniqueSubjectCount = computed(() => {
  const ids = new Set(schedules.value.map((s) => s.subjectId || s.subject?.id || s.subject?.name).filter(Boolean))
  return ids.size
})

const visibleDays = computed(() => {
  const base = [
    { key: 'senin', label: 'Senin', short: 'Sen' },
    { key: 'selasa', label: 'Selasa', short: 'Sel' },
    { key: 'rabu', label: 'Rabu', short: 'Rab' },
    { key: 'kamis', label: 'Kamis', short: 'Kam' },
    { key: 'jumat', label: 'Jumat', short: 'Jum' },
  ]
  const hasSaturday = schedules.value.some((s) => String(s.day || '').toLowerCase() === 'sabtu')
  if (hasSaturday) base.push({ key: 'sabtu', label: 'Sabtu', short: 'Sab' })
  return base
})

const selectedDayLabel = computed(() => {
  const found = visibleDays.value.find((d) => d.key === selectedDay.value)
  return found ? found.label : selectedDay.value
})

function timeToMinutes(t) {
  if (!t) return -1
  const [h, m] = String(t).split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

const selectedDaySchedules = computed(() => {
  const cur = now.getHours() * 60 + now.getMinutes()
  const isToday = selectedDay.value === todayKey
  return schedules.value
    .filter((s) => String(s.day || '').toLowerCase() === selectedDay.value)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
    .map((s) => {
      const start = timeToMinutes(s.startTime)
      const end = timeToMinutes(s.endTime)
      const isOngoing = isToday && start !== -1 && end !== -1 && cur >= start && cur <= end
      const isDone = isToday && end !== -1 && cur > end
      return {
        ...s,
        isOngoing,
        statusLabel: isToday ? (isDone ? 'Selesai' : isOngoing ? 'Berlangsung' : 'Berikutnya') : 'Terjadwal',
        statusClass: isToday
          ? isDone
            ? 'bg-success-soft text-on-success-soft'
            : isOngoing
              ? 'bg-primary text-on-primary'
              : 'bg-surface-subtle text-on-surface-subtle'
          : 'bg-primary-soft text-on-primary-soft',
      }
    })
})

const selectedDayTimeSpan = computed(() => {
  const list = selectedDaySchedules.value
  if (list.length === 0) return ''
  const first = list[0]?.startTime || ''
  const last = list[list.length - 1]?.endTime || ''
  return first && last ? `${first} – ${last}` : ''
})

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
