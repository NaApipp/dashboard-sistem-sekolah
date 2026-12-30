<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md print:hidden">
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
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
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
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option v-for="rc in reportCards" :key="rc.id" :value="rc.id">
            {{ formatReportOption(rc) }}
          </option>
        </select>

        <button
          v-if="activeReport"
          type="button"
          @click="printReport"
          class="px-3.5 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Printer class="w-4 h-4" />
          <span>Cetak / Simpan PDF</span>
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat E-Rapor...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat E-Rapor</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="fetchReportCards"
        class="px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <!-- Empty State -->
    <div
      v-else-if="!activeReport"
      class="bg-surface border border-dashed border-border rounded-xl p-12 text-center flex flex-col items-center gap-3"
    >
      <Award class="w-10 h-10 text-text-muted" />
      <h2 class="font-headline text-title-lg text-text-primary">Belum Ada E-Rapor Diterbitkan</h2>
      <p class="font-body text-body-sm text-text-secondary max-w-md">
        E-Rapor akan muncul di halaman ini setelah seluruh nilai divalidasi dan diterbitkan oleh Wali Kelas.
      </p>
    </div>

    <!-- Active Report Card -->
    <template v-else>
      <!-- Identitas & Status Pengesahan -->
      <section class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md flex-1">
          <div>
            <span class="font-label text-label-sm text-text-secondary block">Nama Peserta Didik</span>
            <span class="font-headline text-title-md text-text-primary">{{ activeReport.student?.name || '-' }}</span>
          </div>
          <div>
            <span class="font-label text-label-sm text-text-secondary block">NISN</span>
            <span class="font-mono text-mono-sm text-text-primary">{{ activeReport.student?.nisn || '-' }}</span>
          </div>
          <div>
            <span class="font-label text-label-sm text-text-secondary block">Kelas / TA</span>
            <span class="font-label text-label-md text-text-primary">
              {{ activeReport.class?.name || '-' }} • {{ activeReport.academicYear?.year || '-' }}
            </span>
          </div>
          <div>
            <span class="font-label text-label-sm text-text-secondary block">Wali Kelas</span>
            <span class="font-label text-label-md text-text-primary">{{ activeReport.homeroomTeacher?.name || '-' }}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-success-soft border border-border shrink-0">
          <ShieldCheck class="w-4 h-4 text-success shrink-0" />
          <div class="flex flex-col">
            <span class="font-label text-label-sm text-on-success-soft capitalize">
              Status: {{ formatStatus(activeReport.status) }}
            </span>
            <span class="font-body text-label-sm text-on-success-soft">
              {{ formatDate(activeReport.workflow?.publishedAt || activeReport.workflow?.validatedAt) }}
            </span>
          </div>
        </div>
      </section>

      <!-- 4 KPI Rapor -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Rata-rata Nilai Akhir</span>
          <span class="font-headline text-headline-md text-primary tabular-nums">
            {{ formatScore(activeReport.averageScore) }}
          </span>
          <span class="font-body text-label-sm text-text-secondary capitalize">
            Semester {{ activeReport.semester || '-' }}
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Total Mata Pelajaran</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ activeReport.totalSubjects ?? activeReport.subjects?.length ?? 0 }} Mapel
          </span>
          <span class="font-body text-label-sm text-text-secondary">
            {{ activeReport.school?.name || 'Sekolah' }}
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Keputusan</span>
          <span class="font-headline text-title-lg text-text-primary">
            {{ formatPromotion(activeReport.promotionDecision) }}
          </span>
          <span class="font-body text-label-sm text-text-secondary">
            Dicetak {{ activeReport.printCount ?? 0 }}x
          </span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Kehadiran Semester</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ attendancePercentText }}</span>
          <span class="font-body text-label-sm text-text-secondary">
            Sakit: {{ attSummary.sakit }} • Izin: {{ attSummary.izin }} • Alpa: {{ attSummary.alpa }}
          </span>
        </article>
      </section>

      <!-- Tabel Nilai Akademik & Deskripsi Capaian -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">A. Nilai Akademik &amp; Capaian Kompetensi</h2>
            <p class="font-body text-body-sm text-text-secondary">Rekap nilai Tugas, UTS, UAS, nilai akhir, dan predikat.</p>
          </div>
        </div>
        <div v-if="activeReport.subjects?.length" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4 w-12">No</th>
                <th class="py-3 px-4">Mata Pelajaran</th>
                <th class="py-3 px-4 text-center">Tugas</th>
                <th class="py-3 px-4 text-center">UTS</th>
                <th class="py-3 px-4 text-center">UAS</th>
                <th class="py-3 px-4 text-center">Nilai Akhir</th>
                <th class="py-3 px-4 text-center">Predikat</th>
                <th class="py-3 px-4">Deskripsi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="(subj, idx) in activeReport.subjects" :key="subj.subjectId || idx">
                <td class="py-3.5 px-4 font-mono text-mono-sm text-text-secondary align-top">
                  {{ String(idx + 1).padStart(2, '0') }}
                </td>
                <td class="py-3.5 px-4 align-top">
                  <p class="font-label text-label-md text-text-primary">{{ subj.subjectName || '-' }}</p>
                  <p class="text-label-sm text-text-secondary">{{ subj.teacherName || subj.subjectCode || '-' }}</p>
                </td>
                <td class="py-3.5 px-4 text-center tabular-nums align-top">{{ formatScore(subj.tugasScore) }}</td>
                <td class="py-3.5 px-4 text-center tabular-nums align-top">{{ formatScore(subj.utsScore) }}</td>
                <td class="py-3.5 px-4 text-center tabular-nums align-top">{{ formatScore(subj.uasScore) }}</td>
                <td class="py-3.5 px-4 text-center font-mono text-mono-sm font-semibold text-text-primary tabular-nums align-top">
                  {{ formatScore(subj.finalScore) }}
                </td>
                <td class="py-3.5 px-4 text-center align-top">
                  <span
                    class="px-2 py-0.5 rounded-full font-label text-label-sm"
                    :class="subj.predicate === 'A' ? 'bg-success-soft text-on-success-soft' : 'bg-primary-soft text-on-primary-soft'"
                  >
                    {{ subj.predicate || '-' }}
                  </span>
                </td>
                <td class="py-3.5 px-4 text-text-secondary align-top">{{ subj.description || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-8 text-center font-body text-body-sm text-text-secondary">
          Belum ada rincian mata pelajaran pada E-Rapor ini.
        </div>
      </section>

      <!-- Ketidakhadiran, Catatan Wali Kelas & Pengesahan -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <article class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-3">
          <h2 class="font-headline text-title-md text-text-primary">B. Rekapitulasi Ketidakhadiran</h2>
          <div class="grid grid-cols-4 gap-gutter-sm text-center">
            <div class="p-3 rounded-lg bg-success-soft border border-border">
              <span class="font-headline text-title-lg text-on-success-soft tabular-nums block">{{ attSummary.hadir }}</span>
              <span class="font-label text-label-sm text-on-success-soft">Hadir</span>
            </div>
            <div class="p-3 rounded-lg bg-surface-subtle border border-border">
              <span class="font-headline text-title-lg text-text-primary tabular-nums block">{{ attSummary.sakit }}</span>
              <span class="font-label text-label-sm text-on-surface-subtle">Sakit</span>
            </div>
            <div class="p-3 rounded-lg bg-surface-subtle border border-border">
              <span class="font-headline text-title-lg text-text-primary tabular-nums block">{{ attSummary.izin }}</span>
              <span class="font-label text-label-sm text-on-surface-subtle">Izin</span>
            </div>
            <div class="p-3 rounded-lg bg-surface-subtle border border-border">
              <span class="font-headline text-title-lg text-text-primary tabular-nums block">{{ attSummary.alpa }}</span>
              <span class="font-label text-label-sm text-on-surface-subtle">Alpa</span>
            </div>
          </div>

          <div v-if="activeReport.administration" class="mt-2 pt-3 border-t border-border text-body-sm text-text-secondary space-y-1">
            <p class="font-label text-label-sm text-text-primary">Pengesahan Sekolah</p>
            <p>
              {{ activeReport.administration.endorsementPlace || '-' }},
              {{ activeReport.administration.endorsementDate || '-' }}
            </p>
            <p>
              {{ activeReport.administration.principalTitle || 'Kepala Sekolah' }}:
              <span class="font-medium text-text-primary">{{ activeReport.administration.principalName || '-' }}</span>
              <span v-if="activeReport.administration.principalNip" class="font-mono text-mono-sm">
                (NIP. {{ activeReport.administration.principalNip }})
              </span>
            </p>
          </div>
        </article>

        <article class="bg-primary-soft border border-border rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-2 justify-between">
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <MessageSquareQuote class="w-4 h-4 text-primary" />
              <h2 class="font-headline text-title-md text-text-primary">C. Catatan Wali Kelas</h2>
            </div>
            <p class="font-body text-body-sm text-text-primary leading-relaxed">
              {{ activeReport.homeroomNotes || 'Tidak ada catatan khusus dari wali kelas.' }}
            </p>
          </div>
          <div class="pt-3 border-t border-primary/15 flex flex-wrap items-center justify-between gap-2 text-label-sm text-on-primary-soft">
            <span>Wali Kelas: {{ activeReport.homeroomTeacher?.name || '-' }}</span>
            <span v-if="activeReport.homeroomTeacher?.nip">NIP. {{ activeReport.homeroomTeacher.nip }}</span>
          </div>
        </article>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Printer, ShieldCheck, MessageSquareQuote, Award } from 'lucide-vue-next'
import { getStudentReportCards, getStudentReportCardDetail } from '../../services/api/siswaPortal'

const reportCards = ref([])
const activeReport = ref(null)
const selectedId = ref('')
const selectedSemesterFilter = ref('')
const loading = ref(true)
const error = ref('')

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
  if (status === 'published') return 'Diterbitkan'
  if (status === 'forwarded_to_tu') return 'Diteruskan ke TU'
  if (status === 'validated') return 'Divalidasi'
  return status || '-'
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

function formatReportOption(rc) {
  const sem = rc.semester === 'ganjil' ? 'Ganjil' : rc.semester === 'genap' ? 'Genap' : rc.semester || ''
  return `${rc.class?.name || 'Kelas'} — ${rc.academicYear?.year || ''} (${sem})`
}

async function loadDetail(id) {
  if (!id) return
  try {
    const detail = await getStudentReportCardDetail(id)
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
    const res = await getStudentReportCards(params)
    const list = Array.isArray(res) ? res : res?.data || []
    reportCards.value = list
    if (list.length > 0) {
      selectedId.value = list[0].id
      activeReport.value = list[0]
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

function printReport() {
  window.print()
}

onMounted(fetchReportCards)
</script>
