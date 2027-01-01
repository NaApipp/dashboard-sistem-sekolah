<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Monitoring Input Nilai Guru
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Dikelompokkan per rombel dan mata pelajaran. Klik kelas untuk melihat rincian mapel.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
        <!-- Batas Tanggal (bisa diedit & disimpan lokal) -->
        <button
          type="button"
          @click="openDeadlineModal"
          title="Klik untuk mengubah batas input nilai"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-subtle hover:bg-border/60 border border-border font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <Clock class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span>Batas: {{ deadlineLabel }}</span>
        </button>

        <button
          type="button"
          :disabled="sendingReminder || loading || pendingCount === 0"
          @click="sendReminder"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer transition-colors disabled:opacity-50"
        >
          <BellRing class="w-4 h-4" aria-hidden="true" />
          <span>{{ sendingReminder ? 'Mengirim...' : 'Kirim Pengingat ke Guru' }}</span>
        </button>
      </div>
    </div>

    <!-- Info status notif BE -->
    <div
      v-if="lastReminderInfo"
      class="px-4 py-2.5 rounded-xl border border-border bg-surface-subtle/60 text-text-secondary font-body text-body-xs flex flex-wrap items-center justify-between gap-2"
    >
      <span>{{ lastReminderInfo }}</span>
      <span class="text-warning font-label">Catatan: notif langsung ke inbox guru mapel belum tersedia di BE</span>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/30 bg-error/10 text-error font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- KPI Ringkasan -->
    <section class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Total Paket Penilaian</p>
        <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">
          {{ stats.total }}
        </p>
        <span class="text-label-sm text-text-secondary">
          {{ stats.uniqueClasses }} Rombel • Semester {{ semesterLabel }}
        </span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Sudah Finalisasi</p>
        <p class="font-headline text-headline-md text-success tabular-nums mt-1">
          {{ stats.finalCount }} ({{ stats.finalPct }}%)
        </p>
        <span class="text-label-sm text-success">Siap masuk leger rapor</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Menunggu Input</p>
        <p class="font-headline text-headline-md text-warning tabular-nums mt-1">
          {{ pendingCount }}
        </p>
        <span class="text-label-sm text-warning">
          {{ pendingCount > 0 ? 'Perlu tindak lanjut guru' : 'Semua nilai sudah final' }}
        </span>
      </div>
    </section>

    <!-- Filter & Pencarian -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="statusFilter = 'all'"
          :class="statusFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Semua ({{ allSubjectsCount }})
        </button>
        <button
          type="button"
          @click="statusFilter = 'Final'"
          :class="statusFilter === 'Final' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Final ({{ finalSubjectsCount }})
        </button>
        <button
          type="button"
          @click="statusFilter = 'Draf'"
          :class="statusFilter === 'Draf' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Draf ({{ draftSubjectsCount }})
        </button>
      </div>
      <div class="relative w-full sm:w-72">
        <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari rombel, mapel, atau guru..."
          class="w-full pl-9 pr-3 py-1.5 rounded-lg border-border bg-background font-body text-body-sm text-text-primary"
        >
      </div>
    </section>

    <!-- Daftar Kelompok per Kelas (Accordion) -->
    <div v-if="loading" class="bg-surface border border-border rounded-xl p-8 text-center text-text-secondary">
      Memuat data monitoring input nilai...
    </div>

    <div v-else-if="filteredClasses.length === 0" class="bg-surface border border-border rounded-xl p-8 text-center text-text-secondary">
      Tidak ada data {{ statusFilter === 'all' ? 'kelas atau mata pelajaran' : `berstatus ${statusFilter}` }} yang sesuai.
    </div>

    <div v-else class="flex flex-col gap-3">
      <article
        v-for="cls in filteredClasses"
        :key="cls.classId"
        class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
      >
        <button
          type="button"
          @click="toggleClass(cls.classId)"
          class="w-full px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-subtle/60 hover:bg-surface-subtle transition-colors text-left cursor-pointer"
        >
          <div class="flex items-center gap-3">
            <ChevronDown
              :class="{ 'rotate-180': expandedClasses[cls.classId] }"
              class="w-4 h-4 text-text-secondary transition-transform shrink-0"
              aria-hidden="true"
            />
            <div>
              <h2 class="font-headline text-title-md text-text-primary">
                {{ cls.className }}
              </h2>
              <p class="font-body text-body-sm text-text-secondary">
                Wali Kelas: {{ cls.homeroomTeacherName || '-' }} • {{ cls.subjects.length }} Mata Pelajaran
              </p>
            </div>
          </div>
          <div class="flex items-center gap-2 pl-7 sm:pl-0">
            <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
              {{ cls.finalCount }} Final
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
              {{ cls.draftCount }} Draf
            </span>
            <span class="font-label text-label-sm text-text-primary tabular-nums ml-1">
              {{ cls.avgProgress }}%
            </span>
          </div>
        </button>

        <div v-if="expandedClasses[cls.classId]" class="overflow-x-auto border-t border-border">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle/40 border-b border-border">
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Guru Pengampu</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Progres</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Status</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr
                v-for="sub in cls.subjects"
                :key="sub.id"
                class="hover:bg-surface-subtle/30 transition-colors"
              >
                <td class="px-4 py-3 font-medium text-text-primary">{{ sub.subjectName }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ sub.teacherName }}</td>
                <td class="px-4 py-3 tabular-nums">{{ sub.progress }}%</td>
                <td class="px-4 py-3">
                  <span
                    :class="sub.status === 'Final' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                    class="px-2 py-0.5 rounded-full font-label text-label-sm"
                  >
                    {{ sub.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    @click="openScoreModal(sub)"
                    class="inline-flex items-center gap-1.5 font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    <Eye class="w-4 h-4" aria-hidden="true" />
                    <span>Lihat Inputan</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </div>

    <!-- Modal Ubah Batas Input Nilai -->
    <div
      v-if="deadlineModal.open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Atur Batas Input Nilai</h2>
          <button
            type="button"
            @click="deadlineModal.open = false"
            aria-label="Tutup modal batas input nilai"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form @submit.prevent="saveDeadline" class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Batas</label>
            <input
              v-model="deadlineModal.isoDate"
              type="date"
              required
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-border">
            <button
              type="button"
              @click="deadlineModal.open = false"
              class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              Simpan Batas
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Detail Hasil Inputan Nilai per Mapel -->
    <div
      v-if="scoreModal.open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-4xl w-full p-gutter-lg flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-start justify-between gap-3 border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Hasil Inputan Nilai — {{ scoreModal.row?.subjectName }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Guru: {{ scoreModal.row?.teacherName }} • Rombel: {{ scoreModal.row?.className }} • Status: {{ scoreModal.row?.status }}
            </p>
          </div>
          <button
            type="button"
            @click="scoreModal.open = false"
            aria-label="Tutup modal inputan nilai"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div class="overflow-x-auto border border-border rounded-lg">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-3 py-2 font-label text-label-sm">NISN</th>
                <th class="px-3 py-2 font-label text-label-sm">Nama Siswa</th>
                <th class="px-3 py-2 font-label text-label-sm text-center">Formatif</th>
                <th class="px-3 py-2 font-label text-label-sm text-center">Sumatif</th>
                <th class="px-3 py-2 font-label text-label-sm text-center">UAS</th>
                <th class="px-3 py-2 font-label text-label-sm text-center">Nilai Akhir</th>
                <th class="px-3 py-2 font-label text-label-sm">Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-if="scoreModal.loading">
                <td colspan="7" class="px-3 py-6 text-center text-text-secondary">
                  Memuat inputan nilai siswa...
                </td>
              </tr>
              <tr v-else v-for="s in scoreModal.rows" :key="s.studentId">
                <td class="px-3 py-2 font-mono text-xs">{{ s.nisn }}</td>
                <td class="px-3 py-2 font-medium">{{ s.studentName }}</td>
                <td class="px-3 py-2 text-center tabular-nums">{{ s.formatif }}</td>
                <td class="px-3 py-2 text-center tabular-nums">{{ s.sumatif }}</td>
                <td class="px-3 py-2 text-center tabular-nums">{{ s.uas }}</td>
                <td class="px-3 py-2 text-center tabular-nums font-semibold">{{ s.finalScore }}</td>
                <td class="px-3 py-2 text-text-secondary">{{ s.description }}</td>
              </tr>
              <tr v-if="!scoreModal.loading && scoreModal.rows.length === 0">
                <td colspan="7" class="px-3 py-6 text-center text-text-secondary">
                  Belum ada rincian nilai siswa yang masuk untuk mata pelajaran ini.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex justify-end pt-2 border-t border-border">
          <button
            type="button"
            @click="scoreModal.open = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notifikasi -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { BellRing, Clock, Search, CheckCircle2, Eye, X, ChevronDown } from 'lucide-vue-next'
import {
  fetchMonitoringPenilaian,
  fetchSubjectScoresDetail,
  sendAssessmentReminder,
} from '../../services/api/monitoringPenilaian'
import { updateReportCardSettings } from '../../services/api/eRapor'

const route = useRoute()

const statusFilter = ref('all') // 'all' | 'Final' | 'Draf'
const searchQuery = ref('')
const loading = ref(false)
const sendingReminder = ref(false)
const errorMessage = ref('')
const lastReminderInfo = ref('')

const classes = ref([])
const expandedClasses = ref({})
const apiSummary = ref(null)

const deadlineIso = ref('2026-12-30')
const deadlineModal = ref({ open: false, isoDate: '2026-12-30' })

const scoreModal = ref({
  open: false,
  loading: false,
  row: null,
  rows: [],
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const academicYearId = computed(() => String(route.query.academicYearId || ''))
const semester = computed(() => String(route.query.semester || 'genap'))
const schoolSlug = computed(() => String(route.params?.schoolSlug || 'default'))
const semesterLabel = computed(() =>
  semester.value.toLowerCase() === 'ganjil' ? 'Ganjil' : 'Genap'
)

const deadlineStorageKey = computed(
  () => `sims_monitoring_deadline_${schoolSlug.value}_${academicYearId.value}_${semester.value}`
)

const formatIndoDate = (iso) => {
  const parts = String(iso || '').split('-')
  if (parts.length !== 3) return iso || '30 Des 2026'
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const day = Number(parts[2])
  const month = months[Number(parts[1]) - 1] || parts[1]
  const year = parts[0]
  return `${day} ${month} ${year}`
}

const deadlineLabel = computed(() => formatIndoDate(deadlineIso.value))

const loadSavedDeadline = () => {
  try {
    const saved = localStorage.getItem(deadlineStorageKey.value)
    if (saved) deadlineIso.value = saved
  } catch {}
}

const openDeadlineModal = () => {
  deadlineModal.value = { open: true, isoDate: deadlineIso.value }
}

const saveDeadline = async () => {
  const nextIso = deadlineModal.value.isoDate
  if (!nextIso) return
  deadlineIso.value = nextIso
  try {
    localStorage.setItem(deadlineStorageKey.value, nextIso)
  } catch {}
  deadlineModal.value.open = false
  showToast(`Batas input nilai diubah menjadi ${formatIndoDate(nextIso)}.`)

  // Opsional: coba sinkron ke settings jika BE mendukung field ini
  await updateReportCardSettings({ assessmentDeadline: nextIso }).catch(() => null)
}

const allSubjects = computed(() => classes.value.flatMap((c) => c.subjects || []))
const allSubjectsCount = computed(() => allSubjects.value.length)
const finalSubjectsCount = computed(
  () => allSubjects.value.filter((s) => s.status === 'Final').length
)
const draftSubjectsCount = computed(
  () => allSubjects.value.filter((s) => s.status !== 'Final').length
)

const stats = computed(() => {
  const total = apiSummary.value?.totalPackages ?? allSubjectsCount.value
  const finalCount = apiSummary.value?.finalizedCount ?? finalSubjectsCount.value
  const pending = apiSummary.value?.pendingCount ?? Math.max(0, total - finalCount)
  const finalPct =
    total > 0 ? ((finalCount / total) * 100).toFixed(1).replace('.', ',') : '0,0'
  const uniqueClasses = apiSummary.value?.classCount ?? classes.value.length

  return { total, finalCount, pending, finalPct, uniqueClasses }
})

const pendingCount = computed(() => stats.value.pending)

const filteredClasses = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return classes.value
    .map((cls) => {
      const subjects = (cls.subjects || []).filter((sub) => {
        const matchStatus = statusFilter.value === 'all' || sub.status === statusFilter.value
        const matchQuery =
          !q ||
          cls.className.toLowerCase().includes(q) ||
          sub.subjectName.toLowerCase().includes(q) ||
          sub.teacherName.toLowerCase().includes(q)
        return matchStatus && matchQuery
      })
      const finalCount = subjects.filter((s) => s.status === 'Final').length
      const draftCount = subjects.length - finalCount
      const avgProgress =
        subjects.length > 0
          ? Math.round(subjects.reduce((acc, s) => acc + Number(s.progress || 0), 0) / subjects.length)
          : 0

      return { ...cls, subjects, finalCount, draftCount, avgProgress }
    })
    .filter((cls) => cls.subjects.length > 0)
})

const toggleClass = (classId) => {
  expandedClasses.value[classId] = !expandedClasses.value[classId]
}

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3000)
}

const loadMonitoring = async () => {
  loadSavedDeadline()
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await fetchMonitoringPenilaian({
      academicYearId: academicYearId.value,
      semester: semester.value,
    })
    classes.value = res.classes || []
    apiSummary.value = res.summary || null
    if (res.deadline) deadlineIso.value = res.deadline

    if (classes.value.length > 0 && Object.keys(expandedClasses.value).length === 0) {
      expandedClasses.value[classes.value[0].classId] = true
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data monitoring input nilai.'
  } finally {
    loading.value = false
  }
}

const openScoreModal = async (row) => {
  scoreModal.value = {
    open: true,
    loading: true,
    row,
    rows: row.studentScores || [],
  }
  try {
    const detailRows = await fetchSubjectScoresDetail({
      classId: row.classId,
      subjectId: row.subjectId,
      academicYearId: academicYearId.value,
      semester: semester.value,
      fallbackRows: row.studentScores || [],
    })
    scoreModal.value.rows = detailRows
  } finally {
    scoreModal.value.loading = false
  }
}

const sendReminder = async () => {
  const pendingSubjects = allSubjects.value.filter((s) => s.status !== 'Final')
  const classIds = [...new Set(pendingSubjects.map((s) => s.classId).filter(Boolean))]
  const teacherIds = [...new Set(pendingSubjects.map((s) => s.teacherId).filter(Boolean))]
  const teacherUserIds = [...new Set(pendingSubjects.map((s) => s.teacherUserId).filter(Boolean))]

  sendingReminder.value = true
  try {
    const result = await sendAssessmentReminder({
      classIds,
      teacherIds,
      teacherUserIds,
      academicYearId: academicYearId.value,
      semester: semester.value,
      message: `Pengingat input nilai semester ${semesterLabel.value} sebelum batas ${deadlineLabel.value}.`,
    })
    const info = `Pengingat wali kelas terkirim (${result.homeroomSent}/${result.homeroomTotal} rombel).`
    lastReminderInfo.value = info
    showToast(info)
  } catch (err) {
    showToast(err?.message || 'Gagal mengirim pengingat ke guru.')
  } finally {
    sendingReminder.value = false
  }
}

watch([academicYearId, semester, schoolSlug], loadMonitoring)
onMounted(loadMonitoring)

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>