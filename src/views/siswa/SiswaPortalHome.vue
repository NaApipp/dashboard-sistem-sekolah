<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
      <div v-for="i in 3" :key="i" class="bg-surface border border-border rounded-xl p-gutter-lg animate-pulse h-36"></div>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat Portal Siswa</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="reload"
        class="px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer self-start sm:self-center shrink-0"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- Summary Cards -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
        <!-- Kehadiran -->
        <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Ringkasan Kehadiran</span>
            <span class="w-9 h-9 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center">
              <CalendarCheck class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ attendanceRateText }}</span>
            <span
              class="px-2 py-0.5 rounded-full font-label text-label-sm"
              :class="attendanceBadge.className"
            >
              {{ attendanceBadge.label }}
            </span>
          </div>
          <p class="font-body text-body-sm text-text-secondary">
            {{ attendanceSummary.hadir }} Hadir • {{ attendanceSummary.izin }} Izin • {{ attendanceSummary.sakit }} Sakit • {{ attendanceSummary.alpa }} Alpa
          </p>
        </article>

        <!-- Ringkasan Nilai Terbaru -->
        <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Rata-Rata Nilai</span>
            <span class="w-9 h-9 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center">
              <Award class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ averageScoreText }}</span>
            <span
              class="px-2 py-0.5 rounded-full font-label text-label-sm"
              :class="grades.length === 0 ? 'bg-surface-subtle text-on-surface-subtle' : numericAverage >= 75 ? 'bg-primary-soft text-on-primary-soft' : 'bg-warning-soft text-on-warning-soft'"
            >
              {{ grades.length === 0 ? 'Belum Ada' : numericAverage >= 75 ? 'Di Atas KKM' : 'Perlu Perbaikan' }}
            </span>
          </div>
          <p class="font-body text-body-sm text-text-secondary truncate">{{ topGradesSummary }}</p>
        </article>

        <!-- Kartu Pengumuman Terbaru -->
        <article class="bg-surface border border-primary/40 rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-md text-primary">Pengumuman Terbaru</span>
            <span
              v-if="unreadCount > 0"
              class="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm shrink-0"
            >
              {{ unreadCount }} Belum Dibaca
            </span>
            <span
              v-else
              class="px-2 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm shrink-0"
            >
              Terbaca
            </span>
          </div>
          <div v-if="latestAnnouncement">
            <h2 class="font-headline text-title-md text-text-primary line-clamp-2">{{ latestAnnouncement.title }}</h2>
            <p class="font-body text-body-sm text-text-secondary mt-1">{{ formatDate(latestAnnouncement.publishedAt || latestAnnouncement.createdAt) }}</p>
          </div>
          <div v-else>
            <h2 class="font-headline text-title-md text-text-secondary">Belum ada pengumuman</h2>
            <p class="font-body text-body-sm text-text-muted mt-1">Pengumuman sekolah akan tampil di sini.</p>
          </div>
          <router-link
            :to="tenantPath('/siswa/pengumuman')"
            class="self-start font-label text-label-sm text-primary hover:underline cursor-pointer"
          >
            Buka Semua Pengumuman →
          </router-link>
        </article>
      </section>

      <!-- Jadwal Hari Ini + Riwayat Presensi Terbaru -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        <section class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Jadwal Pelajaran Hari Ini</h2>
              <p class="font-body text-body-sm text-text-secondary">{{ todayLabel }} • Kelas {{ className }}</p>
            </div>
            <router-link
              :to="tenantPath('/siswa/jadwal')"
              class="font-label text-label-sm text-primary hover:underline cursor-pointer shrink-0"
            >
              Jadwal Mingguan
            </router-link>
          </div>

          <div v-if="todaySchedules.length > 0" class="divide-y divide-border">
            <div
              v-for="item in todaySchedules"
              :key="item.id"
              class="py-3 flex items-center justify-between gap-3"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span
                  class="px-2.5 py-1 rounded-md font-mono text-mono-sm shrink-0"
                  :class="item.isOngoing ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-subtle text-on-surface-subtle'"
                >
                  {{ item.timeLabel }}
                </span>
                <div class="min-w-0">
                  <p class="font-label text-label-md text-text-primary truncate">{{ item.subjectName }}</p>
                  <p class="font-body text-body-sm text-text-secondary truncate">{{ item.teacherName }}</p>
                </div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0" :class="item.statusClass">
                {{ item.statusLabel }}
              </span>
            </div>
          </div>
          <div v-else class="py-8 text-center bg-surface-subtle rounded-lg border border-dashed border-border">
            <p class="font-body text-body-sm text-text-secondary">
              Tidak ada jadwal pelajaran untuk hari {{ todayDayName }}.
            </p>
            <router-link
              :to="tenantPath('/siswa/jadwal')"
              class="inline-block mt-2 font-label text-label-sm text-primary hover:underline"
            >
              Lihat jadwal seluruh minggu →
            </router-link>
          </div>
        </section>

        <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between gap-2">
            <h2 class="font-headline text-title-lg text-text-primary">Presensi Terbaru</h2>
            <router-link
              :to="tenantPath('/siswa/absensi')"
              class="font-label text-label-sm text-primary hover:underline shrink-0"
            >
              Semua
            </router-link>
          </div>
          <div v-if="recentAttendances.length > 0" class="flex flex-col gap-2.5">
            <div
              v-for="att in recentAttendances.slice(0, 5)"
              :key="att.id"
              class="p-3 rounded-lg bg-surface-subtle border border-border flex items-center justify-between gap-2"
            >
              <div class="min-w-0">
                <p class="font-mono text-mono-sm text-text-primary">{{ formatDate(att.date) }}</p>
                <p class="font-body text-label-sm text-text-secondary truncate">
                  {{ att.recordedByUser?.name || att.recordedByUser?.identifier || 'Wali Kelas' }}
                </p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm capitalize shrink-0" :class="attendanceStatusClass(att.status)">
                {{ att.status }}
              </span>
            </div>
          </div>
          <div v-else class="py-6 text-center bg-surface-subtle rounded-lg border border-dashed border-border font-body text-body-sm text-text-secondary">
            Belum ada riwayat presensi tercatat.
          </div>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import { CalendarCheck, Award } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'

const ctx = inject('siswaContext')

const loading = computed(() => ctx.portalLoading.value)
const error = computed(() => ctx.portalError.value)
const portalData = computed(() => ctx.portalData.value)
const reload = () => ctx.refreshPortal()

const className = computed(() => portalData.value?.class?.name || 'Belum ada kelas')

const attendanceSummary = computed(() => {
  const s = portalData.value?.attendanceSummary
  return {
    hadir: s?.hadir ?? 0,
    izin: s?.izin ?? 0,
    sakit: s?.sakit ?? 0,
    alpa: s?.alpa ?? 0,
    total: s?.total ?? 0,
  }
})

const attendanceRate = computed(() => {
  const s = attendanceSummary.value
  const total = s.total || s.hadir + s.izin + s.sakit + s.alpa
  if (!total) return null
  return (s.hadir / total) * 100
})

const attendanceRateText = computed(() => {
  if (attendanceRate.value === null) return '0%'
  return `${attendanceRate.value.toFixed(1).replace('.', ',')}%`
})

const attendanceBadge = computed(() => {
  if (attendanceRate.value === null) return { label: 'Belum Ada Data', className: 'bg-surface-subtle text-on-surface-subtle' }
  if (attendanceRate.value >= 90) return { label: 'Sangat Baik', className: 'bg-success-soft text-on-success-soft' }
  if (attendanceRate.value >= 75) return { label: 'Baik', className: 'bg-primary-soft text-on-primary-soft' }
  return { label: 'Perhatian', className: 'bg-warning-soft text-on-warning-soft' }
})

const grades = computed(() => (Array.isArray(portalData.value?.grades) ? portalData.value.grades : []))

const numericAverage = computed(() => {
  const scores = grades.value.map((g) => Number(g.score)).filter((n) => !Number.isNaN(n))
  if (scores.length === 0) return 0
  return scores.reduce((a, b) => a + b, 0) / scores.length
})

const averageScoreText = computed(() => {
  if (grades.value.length === 0) return '-'
  return numericAverage.value.toFixed(1).replace('.', ',')
})

const topGradesSummary = computed(() => {
  if (grades.value.length === 0) return 'Belum ada nilai yang diinput oleh guru.'
  return grades.value
    .slice(0, 3)
    .map((g) => `${g.subject?.name || 'Mapel'} ${g.score ?? '-'}`)
    .join(' • ')
})

const announcementList = computed(() => {
  if (ctx.announcements.value.length > 0) return ctx.announcements.value
  return Array.isArray(portalData.value?.announcements) ? portalData.value.announcements : []
})

const latestAnnouncement = computed(() => announcementList.value[0] || null)
const unreadCount = computed(() => announcementList.value.filter((a) => ctx.isUnread(a.id)).length)

const recentAttendances = computed(() =>
  Array.isArray(portalData.value?.recentAttendances) ? portalData.value.recentAttendances : []
)

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const now = new Date()
const todayKey = dayKeys[now.getDay()]
const todayDayName = todayKey.charAt(0).toUpperCase() + todayKey.slice(1)
const todayLabel = now.toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function timeToMinutes(t) {
  if (!t) return -1
  const [h, m] = String(t).split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

const todaySchedules = computed(() => {
  const list = Array.isArray(portalData.value?.schedules) ? portalData.value.schedules : []
  const currentMin = now.getHours() * 60 + now.getMinutes()
  return list
    .filter((s) => String(s.day || '').toLowerCase() === todayKey)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
    .map((s) => {
      const start = timeToMinutes(s.startTime)
      const end = timeToMinutes(s.endTime)
      const isOngoing = start !== -1 && end !== -1 && currentMin >= start && currentMin <= end
      const isDone = end !== -1 && currentMin > end
      return {
        id: s.id || `${s.startTime}-${s.subjectId}`,
        timeLabel: `${s.startTime || '--:--'}–${s.endTime || '--:--'}`,
        subjectName: s.subject?.name || 'Mata Pelajaran',
        teacherName: s.teacher?.name || '-',
        isOngoing,
        statusLabel: isDone ? 'Selesai' : isOngoing ? 'Berlangsung' : 'Berikutnya',
        statusClass: isDone
          ? 'bg-success-soft text-on-success-soft'
          : isOngoing
            ? 'bg-warning-soft text-on-warning-soft'
            : 'bg-surface-subtle text-on-surface-subtle',
      }
    })
})

function attendanceStatusClass(status) {
  const s = String(status || '').toLowerCase()
  if (s === 'hadir') return 'bg-success-soft text-on-success-soft'
  if (s === 'izin') return 'bg-primary-soft text-on-primary-soft'
  if (s === 'sakit') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>
