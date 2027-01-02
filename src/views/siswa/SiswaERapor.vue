<template>
  <div class="flex flex-col gap-5 print:block print:gap-0">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-3 print:hidden">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">E-Rapor Digital</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Daftar laporan hasil belajar resmi yang telah diterbitkan untuk akun Anda
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <select
          v-model="selectedSemesterFilter"
          @change="fetchReportCards"
          aria-label="Filter Semester"
          class="rounded-full border border-border bg-surface px-3.5 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Semester</option>
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>

        <select
          v-if="reportCards.length > 1"
          v-model="selectedId"
          @change="loadDetail(selectedId)"
          aria-label="Pilih E-Rapor"
          class="rounded-full border border-border bg-surface px-3.5 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option v-for="rc in reportCards" :key="rc.id" :value="rc.id">
            {{ formatReportOption(rc) }}
          </option>
        </select>

        <button
          v-if="activeReport && isPublished"
          type="button"
          @click="triggerBrowserPrint"
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
        >
          <Printer class="w-4 h-4" aria-hidden="true" />
          <span>Cetak E-Rapor</span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-2xl p-12 text-center font-body text-body-sm text-text-secondary print:hidden">
      Memuat E-Rapor...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-2xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat E-Rapor</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="fetchReportCards"
        class="px-4 py-2 rounded-xl bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!activeReport"
      class="bg-surface border border-dashed border-border rounded-2xl p-12 text-center flex flex-col items-center gap-3 print:hidden"
    >
      <Award class="w-10 h-10 text-text-muted" />
      <h2 class="font-headline text-title-lg text-text-primary">Belum Ada E-Rapor Diterbitkan</h2>
      <p class="font-body text-body-sm text-text-secondary max-w-md">
        E-Rapor akan muncul di halaman ini setelah seluruh nilai divalidasi Wali Kelas dan diterbitkan oleh Tata Usaha.
      </p>
    </div>

    <!-- Active Report Card -->
    <template v-else>
      <!-- Status & KPI Ringkasan -->
      <section v-if="isPublished" class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 print:hidden">
        <article class="bg-secondary text-on-secondary rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col justify-between gap-0.5 sm:gap-1 min-w-0">
          <span class="font-label text-[11px] sm:text-label-sm text-slate-300 truncate">Rata-rata Nilai</span>
          <span class="font-headline text-xl sm:text-headline-md text-on-secondary tabular-nums leading-tight">
            {{ formatScore(activeReport.averageScore) }}
          </span>
          <span class="font-body text-[11px] sm:text-label-sm text-accent capitalize truncate">
            Semester {{ activeReport.semester || '-' }}
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col justify-between gap-0.5 sm:gap-1 min-w-0">
          <span class="font-label text-[11px] sm:text-label-sm text-text-secondary truncate">Total Mapel</span>
          <span class="font-headline text-xl sm:text-headline-md text-text-primary tabular-nums leading-tight">
            {{ activeReport.totalSubjects ?? activeReport.subjects?.length ?? 0 }} Mapel
          </span>
          <span class="font-body text-[11px] sm:text-label-sm text-text-secondary truncate">
            {{ activeReport.school?.name || 'Sekolah' }}
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col justify-between gap-0.5 sm:gap-1 min-w-0">
          <span class="font-label text-[11px] sm:text-label-sm text-text-secondary truncate">Keputusan</span>
          <span class="font-headline text-[15px] sm:text-title-lg text-text-primary leading-tight truncate">
            {{ formatPromotion(activeReport.promotionDecision) }}
          </span>
          <span class="font-body text-[11px] sm:text-label-sm text-text-secondary truncate">
            {{ activeReport.class?.name || '-' }} • {{ activeReport.academicYear?.year || '-' }}
          </span>
        </article>
        <article class="bg-success-soft/70 border border-emerald-200 rounded-xl sm:rounded-2xl p-3 sm:p-4 flex flex-col justify-between gap-0.5 sm:gap-1 min-w-0">
          <div class="flex items-center gap-1 text-on-success-soft min-w-0">
            <ShieldCheck class="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span class="font-label text-[11px] sm:text-label-sm truncate">{{ formatStatus(activeReport.status) }}</span>
          </div>
          <span class="font-headline text-xl sm:text-headline-md text-text-primary tabular-nums leading-tight">
            {{ attendancePercentText }}
          </span>
          <span class="font-body text-[11px] sm:text-label-sm text-on-success-soft truncate">
            {{ formatDate(activeReport.workflow?.publishedAt || activeReport.workflow?.validatedAt) }}
          </span>
        </article>
      </section>

      <!-- Lembar Laporan Hasil Belajar A4 (Skala proporsional di mobile, struktur sama dengan desktop) -->
      <section v-if="isPublished" ref="paperContainerRef" class="w-full overflow-hidden flex justify-center">
        <div :style="scalerBoxStyle" class="shrink-0 print:w-full">
          <div
            ref="paperSheetRef"
            :style="paperSheetStyle"
            class="rapor-print-area bg-white text-black border border-neutral-300 rounded-xl shadow-sm p-7 flex flex-col gap-4 text-[12px] leading-snug text-neutral-900 print:border-0 print:shadow-none print:rounded-none print:p-0 print:text-[11px] print:leading-snug print:gap-3"
          >
            <div class="grid grid-cols-2 gap-x-8 gap-y-1 text-[12px]">
              <div class="grid grid-cols-[122px_10px_1fr]">
                <span>Nama Peserta Didik</span>
                <span>:</span>
                <span class="font-medium">{{ activeReport.student?.name || '-' }}</span>
              </div>
              <div class="grid grid-cols-[110px_10px_1fr]">
                <span>Kelas</span>
                <span>:</span>
                <span>{{ activeReport.class?.name || '-' }}</span>
              </div>

              <div class="grid grid-cols-[122px_10px_1fr]">
                <span>NISN</span>
                <span>:</span>
                <span class="font-mono">{{ activeReport.student?.nisn || '-' }}</span>
              </div>
              <div class="grid grid-cols-[110px_10px_1fr]">
                <span>Fase</span>
                <span>:</span>
                <span>{{ resolvePhase(activeReport.class?.grade) }}</span>
              </div>

              <div class="grid grid-cols-[122px_10px_1fr]">
                <span>Sekolah</span>
                <span>:</span>
                <span>{{ activeReport.school?.name || '-' }}</span>
              </div>
              <div class="grid grid-cols-[110px_10px_1fr]">
                <span>Semester</span>
                <span>:</span>
                <span class="capitalize">{{ activeReport.semester || '-' }}</span>
              </div>

              <div class="grid grid-cols-[122px_10px_1fr]">
                <span>Alamat</span>
                <span>:</span>
                <span>{{ activeReport.student?.address || '-' }}</span>
              </div>
              <div class="grid grid-cols-[110px_10px_1fr]">
                <span>Tahun Pelajaran</span>
                <span>:</span>
                <span>{{ activeReport.academicYear?.year || '-' }}</span>
              </div>
            </div>

            <table class="w-full border-collapse border border-neutral-800 text-[12px]">
              <thead>
                <tr class="rapor-thead bg-neutral-300 text-neutral-900">
                  <th class="border border-neutral-800 px-2 py-1.5 w-11 text-center font-semibold">No</th>
                  <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold">Mata Pelajaran</th>
                  <th class="border border-neutral-800 px-2 py-1.5 w-20 text-center font-semibold">Nilai Akhir</th>
                  <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold">Capaian Kompetensi</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(subj, idx) in activeReport.subjects || []" :key="subj.subjectId || idx">
                  <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums">{{ idx + 1 }}</td>
                  <td class="border border-neutral-800 px-3 py-1.5">{{ subj.subjectName || subj.subjectCode || '-' }}</td>
                  <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums">{{ formatScore(subj.finalScore) }}</td>
                  <td class="border border-neutral-800 px-3 py-1.5">{{ subj.description || '-' }}</td>
                </tr>
                <tr v-if="!activeReport.subjects || activeReport.subjects.length === 0">
                  <td colspan="4" class="border border-neutral-800 px-3 py-3 text-center text-neutral-600">
                    Belum ada rincian nilai mapel.
                  </td>
                </tr>
              </tbody>
            </table>

            <table class="w-full border-collapse border border-neutral-800 text-[12px]">
              <thead>
                <tr class="rapor-thead bg-neutral-300 text-neutral-900">
                  <th class="border border-neutral-800 px-2 py-1.5 w-11 text-center font-semibold">No</th>
                  <th class="border border-neutral-800 px-3 py-1.5 text-left w-1/3 font-semibold">Ekstrakurikuler</th>
                  <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold">Keterangan</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(ext, idx) in extracurricularRows" :key="idx">
                  <td class="border border-neutral-800 px-2 py-1 text-center">{{ ext.no }}</td>
                  <td class="border border-neutral-800 px-3 py-1">{{ ext.name }}</td>
                  <td class="border border-neutral-800 px-3 py-1">{{ ext.note }}</td>
                </tr>
              </tbody>
            </table>

            <div class="grid grid-cols-2 gap-4 items-start">
              <table class="w-full max-w-sm border-collapse border border-neutral-800 text-[12px]">
                <thead>
                  <tr class="rapor-thead bg-neutral-300 text-neutral-900">
                    <th colspan="2" class="border border-neutral-800 px-3 py-1 text-center font-semibold">
                      Ketidakhadiran
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="border border-neutral-800 px-3 py-1">Sakit</td>
                    <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums">
                      {{ attSummary.sakit }} hari
                    </td>
                  </tr>
                  <tr>
                    <td class="border border-neutral-800 px-3 py-1">Izin</td>
                    <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums">
                      {{ attSummary.izin }} hari
                    </td>
                  </tr>
                  <tr>
                    <td class="border border-neutral-800 px-3 py-1">Tanpa Keterangan</td>
                    <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums">
                      {{ attSummary.alpa }} hari
                    </td>
                  </tr>
                </tbody>
              </table>

              <div class="flex flex-col gap-1.5 text-[12px] pl-4">
                <div>
                  <span class="font-semibold">Tempat, Tanggal rapor: </span>
                  <span>
                    {{ activeReport.administration?.endorsementPlace || '-' }},
                    {{ activeReport.administration?.endorsementDate || '-' }}
                  </span>
                </div>
                <div class="border border-neutral-300 rounded p-2 bg-neutral-50">
                  <span class="font-semibold block mb-0.5">Catatan Wali Kelas:</span>
                  <span>{{ activeReport.homeroomNotes || '-' }}</span>
                </div>
                <div
                  v-if="activeReport.promotionDecision"
                  class="border border-neutral-800 rounded p-2 bg-neutral-100"
                >
                  <span class="font-semibold block mb-0.5">Keputusan:</span>
                  <span>{{ promotionDecisionText }}</span>
                </div>
              </div>
            </div>

            <div class="pt-4 text-[12px] flex flex-col gap-5">
              <div class="grid grid-cols-2 gap-6 text-center">
                <div class="flex flex-col items-center">
                  <p class="mb-10">TTD Orang Tua Peserta Didik</p>
                  <p class="font-medium underline">
                    {{ activeReport.student?.parents?.fatherName || activeReport.student?.parents?.motherName || '..........................' }}
                  </p>
                </div>
                <div class="flex flex-col items-center">
                  <p class="mb-10">TTD Wali Kelas</p>
                  <p class="font-medium underline">{{ activeReport.homeroomTeacher?.name || '-' }}</p>
                  <p class="text-[11px] text-neutral-600 font-mono">
                    NIP. {{ activeReport.homeroomTeacher?.nip || '-' }}
                  </p>
                </div>
              </div>

              <div class="flex flex-col items-center text-center">
                <p class="mb-1">TTD Kepala Sekolah</p>
                <img
                  v-if="activeReport.administration?.principalSignature"
                  :src="activeReport.administration.principalSignature"
                  alt="Tanda tangan Kepala Sekolah"
                  class="h-10 object-contain mb-0.5"
                />
                <div v-else class="h-8" />
                <p class="font-medium underline">{{ activeReport.administration?.principalName || '-' }}</p>
                <p class="text-[11px] text-neutral-600 font-mono">
                  NIP. {{ activeReport.administration?.principalNip || '-' }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Status: Belum diterbitkan TU -->
      <div
        v-else
        class="bg-surface border border-dashed border-border rounded-2xl p-gutter-lg flex flex-col items-center text-center gap-3 print:hidden"
      >
        <Hourglass class="w-10 h-10 text-text-muted" />
        <h2 class="font-headline text-title-lg text-text-primary">E-Rapor Belum Diterbitkan</h2>
        <p class="font-body text-body-sm text-text-secondary max-w-md">
          E-Rapor Anda untuk {{ activeReport.class?.name || 'kelas ini' }} —
          {{ activeReport.academicYear?.year || '-' }} (Semester
          {{ activeReport.semester || '-' }}) saat ini berstatus
          <span class="font-semibold text-text-primary">{{ formatStatus(activeReport.status) }}</span
          >. Rapor masih dalam proses dan menunggu penerbitan oleh Tata Usaha.
        </p>
        <p class="font-body text-body-sm text-text-muted">
          Detail nilai, ekstrakurikuler, rekap kehadiran, dan catatan wali kelas akan tersedia
          setelah E-Rapor diterbitkan.
        </p>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { ShieldCheck, Award, Printer, Hourglass } from 'lucide-vue-next'
import { getMyReportCards, getMyReportCardDetail } from '../../services/api/eRapor'

const A4_WIDTH = 794

const paperContainerRef = ref(null)
const paperSheetRef = ref(null)
const paperScale = ref(1)
const paperHeight = ref(0)
let resizeObserver = null

function updatePaperScale() {
  const container = paperContainerRef.value
  const sheet = paperSheetRef.value
  if (!container || !sheet) return
  const availableWidth = container.clientWidth
  if (availableWidth > 0) {
    paperScale.value = Math.min(1, availableWidth / A4_WIDTH)
  }
  const h = sheet.offsetHeight
  if (h > 0) {
    paperHeight.value = h
  }
}

const scalerBoxStyle = computed(() => ({
  width: `${Math.round(A4_WIDTH * paperScale.value)}px`,
  height: paperHeight.value ? `${Math.ceil(paperHeight.value * paperScale.value)}px` : 'auto',
  position: 'relative',
}))

const paperSheetStyle = computed(() => ({
  width: `${A4_WIDTH}px`,
  transform: `scale(${paperScale.value})`,
  transformOrigin: 'top left',
}))

const reportCards = ref([])
const activeReport = ref(null)
const selectedId = ref('')
const selectedSemesterFilter = ref('')
const loading = ref(true)
const error = ref('')

const extracurricularRows = [
  { no: '1', name: 'Pramuka', note: '-' },
  { no: '2', name: 'Jurnalistik', note: '-' },
  { no: 'dst.', name: '', note: '' },
]

const attSummary = computed(() => {
  const s = activeReport.value?.attendanceSummary
  return {
    hadir: s?.hadir ?? 0,
    izin: s?.izin ?? 0,
    sakit: s?.sakit ?? 0,
    alpa: s?.alpa ?? 0,
    total: s?.total ?? 0,
  }
})

const attendancePercentText = computed(() => {
  const s = attSummary.value
  const total = s.total || s.hadir + s.izin + s.sakit + s.alpa
  if (!total) return '0%'
  return `${((s.hadir / total) * 100).toFixed(1).replace('.', ',')}%`
})

function resolvePhase(grade) {
  const g = String(grade || '').trim()
  if (g === '10' || g.toUpperCase() === 'X') return 'E'
  if (g === '11' || g === '12' || ['XI', 'XII'].includes(g.toUpperCase())) return 'F'
  return '-'
}

function formatScore(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '-'
  const num = Number(val)
  return Number.isInteger(num) ? String(num) : num.toFixed(1).replace('.', ',')
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatStatus(status) {
  const s = String(status || '').trim().toLowerCase()
  if (s === 'published') return 'Sudah Diterbitkan'
  if (s === 'forwarded_to_tu' || s === 'forwarded') return 'Diteruskan ke TU'
  if (s === 'validated') return 'Divalidasi'
  return status || '-'
}

function isPublishedCard(rc) {
  return String(rc?.status || '').trim().toLowerCase() === 'published'
}

const isPublished = computed(() => isPublishedCard(activeReport.value))

function triggerBrowserPrint() {
  if (!isPublished.value) return
  window.print()
}

function formatPromotion(decision) {
  const map = {
    naik_kelas: 'Naik Kelas',
    tinggal_kelas: 'Tinggal Kelas',
    lulus: 'Lulus',
    tidak_lulus: 'Tidak Lulus',
  }
  return map[decision] || 'Semester Berjalan'
}

const promotionDecisionText = computed(() => {
  const decision = activeReport.value?.promotionDecision
  if (!decision) return '-'
  const label = formatPromotion(decision)
  return `Berdasarkan pencapaian seluruh kompetensi, peserta didik ditetapkan: ${label.toUpperCase()}.`
})

function formatReportOption(rc) {
  const sem = rc.semester === 'ganjil' ? 'Ganjil' : rc.semester === 'genap' ? 'Genap' : rc.semester || ''
  return `${rc.class?.name || 'Kelas'} — ${rc.academicYear?.year || ''} (${sem})`
}

async function loadDetail(id) {
  if (!id) return
  try {
    const detail = await getMyReportCardDetail(id)
    if (detail) activeReport.value = detail?.data || detail
  } catch {
    activeReport.value = reportCards.value.find((r) => r.id === id) || null
  }
}

async function fetchReportCards() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (selectedSemesterFilter.value) params.semester = selectedSemesterFilter.value
    const res = await getMyReportCards(params)
    const list = Array.isArray(res) ? res : res?.data || []
    reportCards.value = list
    if (list.length > 0) {
      // Prioritaskan rapor yang sudah diterbitkan TU sebagai tampilan awal
      const firstPublished = list.find((rc) => isPublishedCard(rc)) || list[0]
      selectedId.value = firstPublished.id
      activeReport.value = firstPublished
    } else {
      selectedId.value = ''
      activeReport.value = null
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar E-Rapor.'
  } finally {
    loading.value = false
  }
}

watch(
  [activeReport, paperContainerRef, paperSheetRef],
  async () => {
    await nextTick()
    updatePaperScale()
    if (resizeObserver) {
      resizeObserver.disconnect()
      if (paperContainerRef.value) resizeObserver.observe(paperContainerRef.value)
      if (paperSheetRef.value) resizeObserver.observe(paperSheetRef.value)
    }
  }
)

onMounted(() => {
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updatePaperScale())
  }
  window.addEventListener('resize', updatePaperScale)
  fetchReportCards()
})

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', updatePaperScale)
})
</script>

<style scoped>
@media print {
  @page {
    size: A4 portrait;
    margin: 12mm;
  }

  .rapor-thead {
    background-color: #d4d4d4 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .rapor-print-area {
    transform: none !important;
    width: 100% !important;
  }
}
</style>
