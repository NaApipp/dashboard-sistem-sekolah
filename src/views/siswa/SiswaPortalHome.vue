<template>
  <div class="flex flex-col gap-5">
    <!-- Loading State -->
    <div v-if="loading" class="flex flex-col gap-4">
      <div class="bg-secondary/10 border border-border rounded-2xl p-6 animate-pulse h-40"></div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div v-for="i in 3" :key="i" class="bg-surface border border-border rounded-2xl p-5 animate-pulse h-32"></div>
      </div>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-2xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat Portal Siswa</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="reload"
        class="px-4 py-2 rounded-xl bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer self-start sm:self-center shrink-0"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- Hero Card: Jadwal Saat Ini / Hari Ini (Dark Navy matching Stitch) -->
      <section class="bg-secondary text-on-secondary rounded-2xl p-5 md:p-6 shadow-md flex flex-col gap-4">
        <div class="flex items-center justify-between gap-2">
          <span
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm"
            :class="heroStatusPillClass"
          >
            <span class="w-1.5 h-1.5 rounded-full" :class="heroDotClass"></span>
            {{ heroBadgeLabel }}
          </span>
          <span class="font-body text-label-sm text-slate-300 whitespace-nowrap">{{ shortTodayLabel }}</span>
        </div>

        <div class="flex flex-col gap-1">
          <h2 class="font-headline text-headline-md text-on-secondary leading-tight">
            {{ heroSession ? heroSession.subjectName : 'Tidak Ada Sesi Berlangsung' }}
          </h2>
          <p class="font-body text-body-sm text-slate-300">
            <template v-if="heroSession">
              {{ heroSession.timeLabel }} • {{ heroSession.teacherName }} • Kelas {{ className }}
            </template>
            <template v-else>
              {{ todaySchedules.length > 0 ? `Ada ${todaySchedules.length} sesi terjadwal hari ${todayDayName}` : `Tidak ada jadwal pelajaran hari ${todayDayName}` }} • Kelas {{ className }}
            </template>
          </p>
        </div>

        <div class="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <span class="font-body text-label-sm text-slate-300 truncate">
            <template v-if="nextAfterHero">
              Berikutnya: <strong class="text-white font-medium">{{ nextAfterHero.subjectName }}</strong> ({{ nextAfterHero.startTime }})
            </template>
            <template v-else>
              Kelas {{ className }}{{ academicYearShort ? ` • ${academicYearShort}` : '' }}
            </template>
          </span>
          <router-link
            :to="tenantPath('/siswa/jadwal')"
            class="px-4 py-1.5 rounded-full bg-primary hover:bg-blue-500 text-on-primary font-label text-label-sm shrink-0 transition-colors"
          >
            Lihat Jadwal
          </router-link>
        </div>
      </section>

      <!-- KPI Grid -->
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
        <!-- Kehadiran -->
        <article class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-text-secondary">Kehadiran</span>
            <span class="w-8 h-8 rounded-lg bg-success-soft text-success flex items-center justify-center shrink-0">
              <CalendarCheck class="w-4 h-4" />
            </span>
          </div>
          <span class="font-headline text-headline-md text-success tabular-nums">{{ attendanceRateText }}</span>
          <p class="font-body text-label-sm text-text-secondary truncate">
            {{ attendanceSummary.hadir }} Hadir • {{ attendanceSummary.izin }} Izin • {{ attendanceSummary.sakit }} Sakit
          </p>
        </article>

        <!-- Rata-Rata Nilai -->
        <article class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-text-secondary">Rata-Rata Nilai</span>
            <span class="w-8 h-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
              <Award class="w-4 h-4" />
            </span>
          </div>
          <span class="font-headline text-headline-md text-primary tabular-nums">{{ averageScoreText }}</span>
          <p class="font-body text-label-sm text-text-secondary truncate">
            {{ grades.length === 0 ? 'Belum ada nilai' : numericAverage >= 75 ? 'Di atas KKM (75)' : 'Perlu perbaikan' }}
          </p>
        </article>

        <!-- Jadwal Hari Ini -->
        <article class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-text-secondary">Jadwal Hari Ini</span>
            <span class="w-8 h-8 rounded-lg bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
              <CalendarDays class="w-4 h-4" />
            </span>
          </div>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ todaySchedules.length }} Sesi</span>
          <p class="font-body text-label-sm text-text-secondary truncate">Hari {{ todayDayName }}</p>
        </article>

        <!-- Pengumuman -->
        <article class="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-text-secondary">Pengumuman</span>
            <span class="w-8 h-8 rounded-lg bg-warning-soft text-warning flex items-center justify-center shrink-0">
              <Megaphone class="w-4 h-4" />
            </span>
          </div>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ unreadCount }} Baru</span>
          <p class="font-body text-label-sm text-text-secondary truncate">{{ announcementList.length }} total pengumuman</p>
        </article>
      </section>

      <!-- Quick Shortcut Menu (matching Stitch quick icons) -->
      <section class="bg-surface border border-border rounded-2xl p-4 shadow-sm grid grid-cols-4 gap-2 text-center">
        <router-link
          :to="tenantPath('/siswa/jadwal')"
          class="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-surface-subtle transition-colors"
        >
          <span class="w-11 h-11 rounded-2xl bg-primary-soft text-primary flex items-center justify-center">
            <CalendarDays class="w-5 h-5" />
          </span>
          <span class="font-label text-label-sm text-text-primary">Jadwal</span>
        </router-link>
        <router-link
          :to="tenantPath('/siswa/nilai')"
          class="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-surface-subtle transition-colors"
        >
          <span class="w-11 h-11 rounded-2xl bg-success-soft text-success flex items-center justify-center">
            <BarChart3 class="w-5 h-5" />
          </span>
          <span class="font-label text-label-sm text-text-primary">Nilai</span>
        </router-link>
        <router-link
          :to="tenantPath('/siswa/pengumuman')"
          class="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-surface-subtle transition-colors"
        >
          <span class="w-11 h-11 rounded-2xl bg-accent-soft text-on-accent-soft flex items-center justify-center">
            <Megaphone class="w-5 h-5" />
          </span>
          <span class="font-label text-label-sm text-text-primary">Info</span>
        </router-link>
        <router-link
          :to="tenantPath('/siswa/profil')"
          class="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-surface-subtle transition-colors"
        >
          <span class="w-11 h-11 rounded-2xl bg-surface-subtle text-text-primary flex items-center justify-center">
            <IdCard class="w-5 h-5" />
          </span>
          <span class="font-label text-label-sm text-text-primary">Kartu</span>
        </router-link>
      </section>

      <!-- Pengumuman Terbaru Highlight Card -->
      <section class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <span class="font-label text-label-sm text-primary uppercase tracking-wider">Pengumuman Terbaru</span>
          <span
            v-if="latestAnnouncement && ctx.isUnread(latestAnnouncement.id)"
            class="px-2.5 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm"
          >
            Baru
          </span>
          <span
            v-else
            class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm"
          >
            {{ latestAnnouncement ? 'Terbaca' : 'Kosong' }}
          </span>
        </div>

        <template v-if="latestAnnouncement">
          <div>
            <h3 class="font-headline text-title-lg text-text-primary">{{ latestAnnouncement.title }}</h3>
            <p class="font-body text-body-sm text-text-secondary mt-1 line-clamp-2">{{ latestAnnouncement.content }}</p>
            <p class="font-mono text-mono-sm text-text-muted mt-1.5">
              {{ formatDate(latestAnnouncement.publishedAt || latestAnnouncement.createdAt) }}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button
              v-if="ctx.isUnread(latestAnnouncement.id)"
              type="button"
              @click="ctx.markRead(latestAnnouncement.id)"
              class="px-4 py-1.5 rounded-full bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer transition-colors"
            >
              Tandai Sudah Dibaca
            </button>
            <router-link
              :to="tenantPath('/siswa/pengumuman')"
              class="px-4 py-1.5 rounded-full border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm transition-colors"
            >
              Semua Info
            </router-link>
          </div>
        </template>
        <p v-else class="font-body text-body-sm text-text-secondary">
          Belum ada pengumuman sekolah untuk saat ini.
        </p>
      </section>

      <!-- Jadwal Hari Ini + Presensi Terbaru -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <section class="lg:col-span-2 bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Jadwal Pelajaran Hari Ini</h2>
              <p class="font-body text-body-sm text-text-secondary">{{ todayLabel }} • Kelas {{ className }}</p>
            </div>
            <router-link
              :to="tenantPath('/siswa/jadwal')"
              class="font-label text-label-sm text-primary hover:underline shrink-0"
            >
              Jadwal Lengkap
            </router-link>
          </div>

          <div v-if="todaySchedules.length > 0" class="flex flex-col gap-2.5">
            <div
              v-for="item in todaySchedules"
              :key="item.id"
              class="p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors"
              :class="item.isOngoing ? 'border-primary bg-primary-soft/30' : 'border-border bg-surface'"
            >
              <div class="flex items-center gap-3 min-w-0">
                <span
                  class="px-2.5 py-1 rounded-lg font-mono text-mono-sm shrink-0"
                  :class="item.isOngoing ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle'"
                >
                  {{ item.timeLabel }}
                </span>
                <div class="min-w-0">
                  <p class="font-label text-label-md text-text-primary truncate">{{ item.subjectName }}</p>
                  <p class="font-body text-label-sm text-text-secondary truncate">{{ item.teacherName }}</p>
                </div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0" :class="item.statusClass">
                {{ item.statusLabel }}
              </span>
            </div>
          </div>
          <div v-else class="py-8 text-center bg-surface-subtle rounded-xl border border-dashed border-border">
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

        <section class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-3">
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
              class="p-3 rounded-xl bg-surface-subtle/70 border border-border flex items-center justify-between gap-2"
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
          <div v-else class="py-6 text-center bg-surface-subtle rounded-xl border border-dashed border-border font-body text-body-sm text-text-secondary">
            Belum ada riwayat presensi tercatat.
          </div>
        </section>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'
import {
  CalendarCheck,
  Award,
  CalendarDays,
  Megaphone,
  BarChart3,
  CreditCard as IdCard,
} from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'

const ctx = inject('siswaContext')

const loading = computed(() => ctx.portalLoading.value)
const error = computed(() => ctx.portalError.value)
const portalData = computed(() => ctx.portalData.value)
const reload = () => ctx.refreshPortal()

const className = computed(() => portalData.value?.class?.name || 'Belum ada kelas')
const academicYearShort = computed(() => {
  const ay = portalData.value?.academicYear
  if (!ay?.year) return ''
  const sem = ay.activeSemester ? ` • ${ay.activeSemester === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''
  return `TA ${ay.year}${sem}`
})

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
const shortTodayLabel = now.toLocaleDateString('id-ID', {
  weekday: 'long',
  day: '2-digit',
  month: 'short',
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
        startTime: s.startTime || '--:--',
        timeLabel: `${s.startTime || '--:--'}–${s.endTime || '--:--'}`,
        subjectName: s.subject?.name || 'Mata Pelajaran',
        teacherName: s.teacher?.name || '-',
        isOngoing,
        isDone,
        statusLabel: isDone ? 'Selesai' : isOngoing ? 'Berlangsung' : 'Berikutnya',
        statusClass: isDone
          ? 'bg-success-soft text-on-success-soft'
          : isOngoing
            ? 'bg-primary text-on-primary'
            : 'bg-surface-subtle text-on-surface-subtle',
      }
    })
})

const ongoingSession = computed(() => todaySchedules.value.find((s) => s.isOngoing) || null)
const nextUpcomingSession = computed(() => todaySchedules.value.find((s) => !s.isDone && !s.isOngoing) || null)
const heroSession = computed(() => ongoingSession.value || nextUpcomingSession.value || null)

const nextAfterHero = computed(() => {
  if (!heroSession.value) return null
  const idx = todaySchedules.value.findIndex((s) => s.id === heroSession.value.id)
  return idx >= 0 && idx + 1 < todaySchedules.value.length ? todaySchedules.value[idx + 1] : null
})

const heroBadgeLabel = computed(() => {
  if (ongoingSession.value) return 'Sedang Berlangsung'
  if (nextUpcomingSession.value) return 'Berikutnya'
  return todaySchedules.value.length > 0 ? 'Selesai Hari Ini' : 'Ringkasan Hari Ini'
})

const heroStatusPillClass = computed(() => {
  if (ongoingSession.value) return 'bg-primary/25 text-accent'
  return 'bg-white/10 text-slate-200'
})

const heroDotClass = computed(() => {
  if (ongoingSession.value) return 'bg-accent animate-pulse'
  return 'bg-slate-300'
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
