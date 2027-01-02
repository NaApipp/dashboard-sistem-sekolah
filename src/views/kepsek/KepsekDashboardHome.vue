<script setup>
import { computed, inject, ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { getPrincipalReportCards } from '../../services/api/kepsek'

const auth = useAuthStore()
const ctx = inject('kepsekContext')

const reportCards = ref([])
const loading = computed(() => ctx.summaryLoading.value)
const error = computed(() => ctx.summaryError.value)
const summary = computed(() => ctx.summary.value)

const academicSubtitle = computed(() => {
  const ay = summary.value?.activeAcademicYear
  const sem = ay?.activeSemester ? ` • Semester ${ay.activeSemester === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''
  const year = ay?.year ? `TA ${ay.year}` : ''
  const dateText = summary.value?.date ? ` • Per ${summary.value.date}` : ''
  return `${auth.schoolName}${year ? ` • ${year}${sem}` : ''}${dateText}`
})

const attendanceToday = computed(() => summary.value?.attendanceToday || { hadir: 0, izin: 0, sakit: 0, alpa: 0, total: 0 })
const attendanceRateText = computed(() => {
  const t = attendanceToday.value.total || 0
  if (!t) return '0%'
  return `${((attendanceToday.value.hadir / t) * 100).toFixed(1).replace('.', ',')}%`
})

const averageGradeText = computed(() => {
  const v = summary.value?.averageGrade
  if (v === null || v === undefined || Number.isNaN(Number(v))) return '-'
  return Number(v).toFixed(1).replace('.', ',')
})

const reportCardStatusCounts = computed(() => {
  const counts = { total: reportCards.value.length, validated: 0, forwarded: 0, published: 0 }
  for (const rc of reportCards.value) {
    if (rc.status === 'published') counts.published += 1
    else if (rc.status === 'forwarded_to_tu') counts.forwarded += 1
    else if (rc.status === 'validated') counts.validated += 1
  }
  return counts
})

const kpis = computed(() => {
  const c = summary.value?.counts || {}
  return [
    {
      label: 'Total Siswa Aktif',
      value: `${c.activeStudents ?? 0}`,
      note: `${c.totalClasses ?? 0} rombel • ${c.totalStudents ?? 0} total siswa`,
      tone: 'text-slate-900',
    },
    {
      label: 'Rata-rata Nilai Sekolah',
      value: averageGradeText.value,
      note: `${c.totalSubjects ?? 0} mata pelajaran terdaftar`,
      tone: 'text-blue-600',
    },
    {
      label: 'Kehadiran Hari Ini',
      value: attendanceRateText.value,
      note: `${attendanceToday.value.hadir} / ${attendanceToday.value.total} tercatat hadir`,
      tone: 'text-amber-700',
    },
    {
      label: 'Jurnal Terisi Hari Ini',
      value: `${summary.value?.journalsToday ?? 0} Sesi`,
      note: `${c.totalTeachers ?? 0} guru • ${c.totalSchedules ?? 0} jadwal`,
      tone: 'text-green-700',
    },
  ]
})

const shortcuts = computed(() => [
  {
    title: 'Monitoring E-Rapor',
    desc: 'Pantau status rapor & pengaturan pengesahan',
    to: 'e-rapor',
    badge: reportCardStatusCounts.value.total > 0 ? String(reportCardStatusCounts.value.total) : null,
  },
  {
    title: 'Jurnal Mengajar',
    desc: 'Pantau KBM harian & kesesuaian jadwal',
    to: 'jurnal-mengajar',
    badge: typeof summary.value?.journalsToday === 'number' ? String(summary.value.journalsToday) : null,
  },
  { title: 'Kelengkapan Guru', desc: 'Cek rekap jurnal & nilai tiap guru', to: 'kelengkapan', badge: null },
  {
    title: 'Monitoring Pengumuman',
    desc: 'Buat, ubah & pantau pengumuman sekolah',
    to: 'pengumuman',
    badge: typeof summary.value?.counts?.totalAnnouncements === 'number' ? String(summary.value.counts.totalAnnouncements) : null,
  },
  { title: 'Kehadiran', desc: 'Rekap per tingkat, rombel & siswa', to: 'kehadiran', badge: null },
  { title: 'Capaian Nilai', desc: 'Distribusi KKM & rombel terbaik', to: 'nilai', badge: null },
])

const recentAnnouncements = computed(() =>
  Array.isArray(summary.value?.recentAnnouncements) ? summary.value.recentAnnouncements : []
)

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatTargetRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Semua'
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  return roles.map((r) => map[r] || r).join(', ')
}

function printSummary() {
  window.print()
}

async function loadExtra() {
  try {
    const res = await getPrincipalReportCards({ limit: 100 })
    reportCards.value = Array.isArray(res) ? res : res?.data || []
  } catch {
    reportCards.value = []
  }
}

async function reloadAll() {
  await Promise.allSettled([ctx.refreshSummary(), loadExtra()])
}

onMounted(loadExtra)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Dashboard Kepala Sekolah</h1>
        <p class="text-xs text-slate-500">{{ academicSubtitle }}</p>
      </div>
      <div class="flex items-center gap-2.5 print:hidden">
        <button
          type="button"
          class="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
          @click="reloadAll"
        >
          Muat Ulang
        </button>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="printSummary"
        >
          Cetak Ringkasan
        </button>
      </div>
    </header>

    <div v-if="loading" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="i in 4" :key="i" class="bg-white border border-slate-200 rounded-xl p-4 h-28 animate-pulse"></div>
    </div>

    <div
      v-else-if="error"
      class="bg-white border border-red-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3"
    >
      <div>
        <p class="font-semibold text-sm text-red-700">Gagal Memuat Ringkasan Dashboard</p>
        <p class="text-xs text-slate-600 mt-0.5">{{ error }}</p>
      </div>
      <button
        type="button"
        class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer"
        @click="reloadAll"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <section aria-label="Ringkasan KPI Utama" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <article
          v-for="kpi in kpis"
          :key="kpi.label"
          class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1"
        >
          <span class="text-xs font-medium text-slate-500">{{ kpi.label }}</span>
          <span class="text-3xl font-bold tabular-nums" :class="kpi.tone">{{ kpi.value }}</span>
          <span class="text-xs text-slate-500">{{ kpi.note }}</span>
        </article>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="font-semibold text-base text-slate-900">Pengumuman Terbaru</h2>
              <p class="text-xs text-slate-500">Daftar pengumuman yang baru dipublikasikan</p>
            </div>
            <RouterLink to="pengumuman" class="text-xs font-medium text-blue-600 hover:underline">
              Kelola Semua →
            </RouterLink>
          </div>
          <div v-if="recentAnnouncements.length > 0" class="divide-y divide-slate-200">
            <div
              v-for="ann in recentAnnouncements"
              :key="ann.id"
              class="py-3 flex items-center justify-between gap-3"
            >
              <div class="min-w-0">
                <p class="text-sm font-medium text-slate-900 truncate">{{ ann.title }}</p>
                <p class="text-xs text-slate-500">
                  Target: {{ formatTargetRoles(ann.targetRoles) }} • {{ formatDate(ann.publishedAt) }}
                </p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium shrink-0">
                Tayang
              </span>
            </div>
          </div>
          <div v-else class="py-8 text-center text-sm text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-200">
            Belum ada pengumuman terbaru.
          </div>

          <div
            v-if="reportCardStatusCounts.total > 0"
            class="pt-3 border-t border-slate-200 flex flex-col gap-2"
          >
            <p class="text-xs font-medium text-slate-500">Ringkasan Status E-Rapor</p>
            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <p class="text-xs text-slate-500">E-Rapor Divalidasi</p>
                <p class="font-mono font-semibold text-slate-900">{{ reportCardStatusCounts.validated }}</p>
              </div>
              <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200">
                <p class="text-xs text-amber-800">E-Rapor ke TU</p>
                <p class="font-mono font-semibold text-amber-800">{{ reportCardStatusCounts.forwarded }}</p>
              </div>
              <div class="p-2.5 rounded-lg bg-green-50 border border-green-200">
                <p class="text-xs text-green-800">E-Rapor Terbit</p>
                <p class="font-mono font-semibold text-green-800">{{ reportCardStatusCounts.published }}</p>
              </div>
            </div>
          </div>
        </article>

        <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
          <h2 class="font-semibold text-base text-slate-900">Akses Cepat Modul</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <RouterLink
              v-for="sc in shortcuts"
              :key="sc.to"
              :to="sc.to"
              class="p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors flex flex-col gap-1"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-slate-900">{{ sc.title }}</span>
                <span
                  v-if="sc.badge"
                  class="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-[11px]"
                >
                  {{ sc.badge }}
                </span>
              </div>
              <span class="text-[11px] text-slate-500 leading-snug">{{ sc.desc }}</span>
            </RouterLink>
          </div>
        </article>
      </section>
    </template>
  </div>
</template>
