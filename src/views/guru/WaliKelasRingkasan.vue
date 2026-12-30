<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Ringkasan &amp; Data Siswa{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Wali Kelas: {{ auth.displayName }} • {{ academicSubtitle }}
        </p>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2 shrink-0">
        <router-link
          :to="tenantPath('/guru/walikelas/absensi')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-subtle hover:bg-border/60 border border-border text-text-primary font-label text-label-sm"
        >
          <CalendarCheck class="w-4 h-4 text-primary" />
          <span>Input Absensi</span>
        </router-link>
        <router-link
          :to="tenantPath('/guru/walikelas/e-rapor')"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm"
        >
          <FileCheck2 class="w-4 h-4" />
          <span>Kelola E-Rapor</span>
        </router-link>
      </div>
    </div>

    <!-- Not Homeroom Notice -->
    <div
      v-if="!ctx.contextLoading.value && !homeroomClass"
      class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center space-y-2"
    >
      <p class="font-headline text-title-md text-on-warning-soft">Anda Belum Ditetapkan sebagai Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90">
        Fitur perwalian hanya aktif untuk guru yang memiliki kelas wali pada tahun ajaran aktif. Hubungi Admin Sekolah jika diperlukan.
      </p>
    </div>

    <template v-else>
      <!-- KPI Summary Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Total Siswa Perwalian</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ students.length }} Siswa</span>
          <span class="font-body text-label-sm text-on-surface-subtle">
            {{ genderCounts.L }} Laki-laki • {{ genderCounts.P }} Perempuan
          </span>
        </article>
        <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-success-soft">Kehadiran Tercatat</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ attendanceRateText }}</span>
          <span class="font-body text-label-sm text-on-success-soft">{{ attendances.length }} catatan presensi</span>
        </article>
        <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-primary-soft">E-Rapor Terbit / Ada</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ publishedReportCount }} / {{ students.length }}
          </span>
          <span class="font-body text-label-sm text-on-primary-soft">{{ reportCards.length }} rapor tervalidasi</span>
        </article>
        <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-warning-soft">Catatan Wali Terisi</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ notesFilledCount }} Siswa
          </span>
          <span class="font-body text-label-sm text-on-warning-soft">Tersimpan di E-Rapor</span>
        </article>
      </section>

      <!-- Info read-only biodata -->
      <div class="p-3.5 bg-surface-subtle border border-border rounded-xl flex items-start gap-2.5 font-body text-body-sm text-text-secondary">
        <Info class="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <span>Perubahan biodata induk siswa (nama, NISN, nomor HP wali) dikelola oleh Admin Sekolah / Tata Usaha (`PATCH /students/{id}`).</span>
      </div>

      <!-- Daftar Siswa -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Daftar Siswa {{ homeroomClass?.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">Data siswa langsung dari server.</p>
          </div>
          <div class="relative w-full sm:w-64">
            <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Cari nama atau NISN..."
              class="pl-9 pr-3 py-2 rounded-lg border border-border bg-background font-body text-body-sm w-full"
            />
          </div>
        </div>

        <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary">Memuat data siswa...</div>
        <div v-else-if="error" class="p-6 text-body-sm text-error">{{ error }}</div>
        <div v-else-if="filteredStudents.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Siswa</th>
                <th class="py-3 px-4 text-center">L/P</th>
                <th class="py-3 px-4 text-right">Kehadiran</th>
                <th class="py-3 px-4 text-right">Rata-Rata Rapor</th>
                <th class="py-3 px-4">Status Rapor</th>
                <th class="py-3 px-4 text-right">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="s in filteredStudents" :key="s.id" class="hover:bg-surface-subtle/60">
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ s.nisn }}</td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ s.name }}</td>
                <td class="py-3 px-4 text-center text-text-secondary">{{ s.gender }}</td>
                <td class="py-3 px-4 text-right tabular-nums">{{ s.attendanceText }}</td>
                <td class="py-3 px-4 text-right font-label tabular-nums text-primary">{{ s.avgText }}</td>
                <td class="py-3 px-4">
                  <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap" :class="s.reportBadgeClass">
                    {{ s.reportStatus }}
                  </span>
                </td>
                <td class="py-3 px-4 text-right">
                  <router-link :to="tenantPath('/guru/walikelas/e-rapor')" class="font-label text-label-sm text-primary hover:underline">
                    E-Rapor
                  </router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-body-sm text-text-secondary">
          Belum ada siswa terdaftar di kelas perwalian ini.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue'
import { CalendarCheck, FileCheck2, Search, Info } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getTeacherClassStudents } from '../../services/api/guru'
import { getAttendances } from '../../services/api/attendance'
import { getReportCards } from '../../services/api/eRapor'

const auth = useAuthStore()
const ctx = inject('guruContext')

const homeroomClass = computed(() => ctx.homeroomClass.value)
const academicSubtitle = computed(() => {
  const ay = ctx.activeAcademicYear.value
  return ay?.year ? `TA ${ay.year} • Semester ${ay.activeSemester || '-'}` : 'Semester Aktif'
})

const students = ref([])
const attendances = ref([])
const reportCards = ref([])
const searchQuery = ref('')
const loading = ref(true)
const error = ref('')

const genderCounts = computed(() => {
  let L = 0
  let P = 0
  students.value.forEach((s) => {
    if (s.gender === 'L') L += 1
    else if (s.gender === 'P') P += 1
  })
  return { L, P }
})

const attendanceRateText = computed(() => {
  if (attendances.value.length === 0) return '-'
  const hadir = attendances.value.filter((a) => String(a.status).toLowerCase() === 'hadir').length
  return `${((hadir / attendances.value.length) * 100).toFixed(1).replace('.', ',')}%`
})

const publishedReportCount = computed(() => reportCards.value.filter((r) => r.status === 'published').length)
const notesFilledCount = computed(() => reportCards.value.filter((r) => !!(r.homeroomNotes && r.homeroomNotes.trim())).length)

const enrichedStudents = computed(() => {
  const rcMap = new Map(reportCards.value.map((r) => [r.student?.id || r.studentId, r]))
  const attMap = new Map()
  attendances.value.forEach((a) => {
    const id = a.studentId || a.student?.id
    if (!id) return
    if (!attMap.has(id)) attMap.set(id, { hadir: 0, total: 0 })
    const entry = attMap.get(id)
    entry.total += 1
    if (String(a.status).toLowerCase() === 'hadir') entry.hadir += 1
  })

  return students.value.map((s) => {
    const rc = rcMap.get(s.id)
    const att = attMap.get(s.id)
    let reportStatus = 'Belum Ada'
    let reportBadgeClass = 'bg-surface-subtle text-on-surface-subtle'
    if (rc?.status === 'published') {
      reportStatus = 'Diterbitkan'
      reportBadgeClass = 'bg-success-soft text-on-success-soft'
    } else if (rc?.status === 'forwarded_to_tu') {
      reportStatus = 'Ke TU'
      reportBadgeClass = 'bg-warning-soft text-on-warning-soft'
    } else if (rc?.status === 'validated') {
      reportStatus = 'Tervalidasi'
      reportBadgeClass = 'bg-primary-soft text-on-primary-soft'
    }
    return {
      ...s,
      attendanceText: att && att.total ? `${((att.hadir / att.total) * 100).toFixed(0)}%` : '-',
      avgText: rc?.averageScore !== undefined && rc?.averageScore !== null ? Number(rc.averageScore).toFixed(1).replace('.', ',') : '-',
      reportStatus,
      reportBadgeClass,
    }
  })
})

const filteredStudents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return enrichedStudents.value
  return enrichedStudents.value.filter((s) => `${s.nisn} ${s.name}`.toLowerCase().includes(q))
})

async function loadAll(classId) {
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const [stRes, attRes, rcRes] = await Promise.allSettled([
      getTeacherClassStudents(classId),
      getAttendances({ classId, limit: 100 }),
      getReportCards({ classId, limit: 100 }),
    ])
    if (stRes.status === 'fulfilled') {
      const list = Array.isArray(stRes.value) ? stRes.value : stRes.value?.data || []
      students.value = list.map((s) => ({
        id: s.id || s.studentId || s.student?.id,
        nisn: s.nisn || s.student?.nisn || '-',
        name: s.name || s.student?.name || '-',
        gender: s.gender || s.student?.gender || '-',
      }))
    } else {
      error.value = stRes.reason?.message || 'Gagal memuat siswa kelas perwalian.'
    }
    if (attRes.status === 'fulfilled') attendances.value = Array.isArray(attRes.value) ? attRes.value : attRes.value?.data || []
    if (rcRes.status === 'fulfilled') reportCards.value = Array.isArray(rcRes.value) ? rcRes.value : rcRes.value?.data || []
  } finally {
    loading.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  (id) => loadAll(id),
  { immediate: true }
)
</script>
