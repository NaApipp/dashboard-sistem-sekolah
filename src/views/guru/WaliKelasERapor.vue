<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Sistem E-Rapor{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Validasi nilai, teruskan ke TU, dan cetak/terbitkan E-Rapor kelas perwalian
        </p>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          :disabled="busy"
          @click="validateClass"
          class="px-3 py-2 rounded-md bg-surface-subtle hover:bg-border/60 border border-border text-text-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
        >
          Validasi Kelas
        </button>
        <button
          type="button"
          :disabled="busy"
          @click="forwardToTu"
          class="px-3 py-2 rounded-md bg-warning-soft hover:opacity-90 border border-warning/30 text-on-warning-soft font-label text-label-sm cursor-pointer disabled:opacity-50"
        >
          Teruskan ke TU
        </button>
        <button
          type="button"
          :disabled="busy"
          @click="printAllClass"
          class="px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
        >
          <Printer class="w-4 h-4" />
          <span>Cetak &amp; Terbitkan Massal</span>
        </button>
      </div>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.</p>
    </div>

    <template v-else>
      <!-- 4 KPI -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Total E-Rapor</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ reportCards.length }}</span>
          <span class="font-body text-label-sm text-text-secondary capitalize">Semester {{ semester }}</span>
        </article>
        <article class="bg-primary-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-primary-soft">Tervalidasi</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ statusCounts.validated }}</span>
          <span class="font-body text-label-sm text-on-primary-soft">Siap diteruskan ke TU</span>
        </article>
        <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-warning-soft">Diteruskan ke TU</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ statusCounts.forwarded }}</span>
          <span class="font-body text-label-sm text-on-warning-soft">Menunggu cetak/terbit</span>
        </article>
        <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-success-soft">Sudah Diterbitkan</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ statusCounts.published }}</span>
          <span class="font-body text-label-sm text-on-success-soft">Tampil di portal siswa</span>
        </article>
      </section>

      <!-- Tabel E-Rapor -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Daftar E-Rapor {{ homeroomClass?.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              Mode rapor sekolah: <span class="font-semibold">{{ settings.raporMode === 'promotion' ? 'Kenaikan Kelas' : 'Semester' }}</span>
            </p>
          </div>
          <select v-model="semester" @change="loadData" class="rounded-lg border border-border bg-surface font-label text-label-sm py-1.5 px-3">
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </select>
        </div>

        <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary">Memuat E-Rapor...</div>
        <div v-else-if="error" class="p-6 text-body-sm text-error">{{ error }}</div>
        <div v-else-if="reportCards.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Siswa</th>
                <th class="py-3 px-4 text-center">Mapel</th>
                <th class="py-3 px-4 text-right">Rata-Rata</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-center">Cetak</th>
                <th class="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="rc in reportCards" :key="rc.id" class="hover:bg-surface-subtle/50">
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ rc.student?.nisn || '-' }}</td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ rc.student?.name || '-' }}</td>
                <td class="py-3 px-4 text-center font-mono text-mono-sm">{{ rc.totalSubjects ?? rc.subjects?.length ?? 0 }}</td>
                <td class="py-3 px-4 text-right font-mono text-mono-sm font-semibold text-primary">
                  {{ formatScore(rc.averageScore) }}
                </td>
                <td class="py-3 px-4">
                  <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap" :class="statusBadge(rc.status)">
                    {{ formatStatus(rc.status) }}
                  </span>
                </td>
                <td class="py-3 px-4 text-center font-mono text-mono-sm">{{ rc.printCount ?? 0 }}x</td>
                <td class="py-3 px-4 text-right whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    @click="detailItem = rc"
                    class="font-label text-label-sm text-text-secondary hover:text-primary cursor-pointer"
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    :disabled="busy"
                    @click="printSingle(rc)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Cetak &amp; Terbit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-body-sm text-text-secondary">
          Belum ada E-Rapor tervalidasi. Pastikan guru mapel sudah mengirim nilai lalu klik <strong>Validasi Kelas</strong>.
        </div>
      </section>
    </template>

    <!-- Modal Detail Rapor -->
    <div
      v-if="detailItem"
      class="fixed inset-0 z-50 bg-secondary/50 flex items-center justify-center p-4"
      @click.self="detailItem = null"
    >
      <div class="bg-surface rounded-xl border border-border max-w-2xl w-full p-5 shadow-xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-md text-text-primary">{{ detailItem.student?.name || '-' }}</h2>
            <p class="font-body text-label-sm text-text-secondary">
              NISN: {{ detailItem.student?.nisn || '-' }} • Rata-rata: {{ formatScore(detailItem.averageScore) }}
            </p>
          </div>
          <button type="button" class="text-label-sm text-text-secondary hover:text-text-primary cursor-pointer" @click="detailItem = null">
            Tutup
          </button>
        </div>
        <div v-if="detailItem.subjects?.length" class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-label-sm">
                <th class="py-2 px-3">Mapel</th>
                <th class="py-2 px-3 text-center">Tugas</th>
                <th class="py-2 px-3 text-center">UTS</th>
                <th class="py-2 px-3 text-center">UAS</th>
                <th class="py-2 px-3 text-center">Akhir</th>
                <th class="py-2 px-3 text-center">Predikat</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="(s, idx) in detailItem.subjects" :key="s.subjectId || idx">
                <td class="py-2 px-3 font-medium">{{ s.subjectName }}</td>
                <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.tugasScore) }}</td>
                <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.utsScore) }}</td>
                <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.uasScore) }}</td>
                <td class="py-2 px-3 text-center font-semibold tabular-nums">{{ formatScore(s.finalScore) }}</td>
                <td class="py-2 px-3 text-center">{{ s.predicate || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-if="detailItem.homeroomNotes" class="p-3 rounded-lg bg-primary-soft text-body-sm text-text-primary">
          <p class="font-label text-label-sm text-on-primary-soft mb-1">Catatan Wali Kelas</p>
          <p>{{ detailItem.homeroomNotes }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch } from 'vue'
import { Printer } from 'lucide-vue-next'
import {
  getReportCards,
  getReportCardSettings,
  validateHomeroomReportCards,
  forwardHomeroomReportCardsToTu,
  printReportCard,
  printClassReportCards,
} from '../../services/api/eRapor'

const ui = inject('guruUI')
const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const semester = ref('ganjil')
const reportCards = ref([])
const loading = ref(true)
const busy = ref(false)
const error = ref('')
const detailItem = ref(null)
const settings = reactive({
  raporMode: 'semester',
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
})

const statusCounts = computed(() => {
  const c = { validated: 0, forwarded: 0, published: 0 }
  reportCards.value.forEach((r) => {
    if (r.status === 'published') c.published += 1
    else if (r.status === 'forwarded_to_tu') c.forwarded += 1
    else if (r.status === 'validated') c.validated += 1
  })
  return c
})

function formatScore(v) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return '-'
  return Number(v).toFixed(1).replace('.', ',')
}

function formatStatus(st) {
  if (st === 'published') return 'Diterbitkan'
  if (st === 'forwarded_to_tu') return 'Diteruskan ke TU'
  if (st === 'validated') return 'Divalidasi'
  return st || '-'
}

function statusBadge(st) {
  if (st === 'published') return 'bg-success-soft text-on-success-soft'
  if (st === 'forwarded_to_tu') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-primary-soft text-on-primary-soft'
}

async function loadData() {
  const classId = homeroomClass.value?.id
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const [rcRes, setRes] = await Promise.allSettled([
      getReportCards({ classId, semester: semester.value, limit: 100 }),
      getReportCardSettings(),
    ])
    if (rcRes.status === 'fulfilled') {
      reportCards.value = Array.isArray(rcRes.value) ? rcRes.value : rcRes.value?.data || []
    } else {
      error.value = rcRes.reason?.message || 'Gagal memuat E-Rapor.'
    }
    if (setRes.status === 'fulfilled') {
      const data = setRes.value?.data || setRes.value
      if (data) Object.assign(settings, data)
    }
  } finally {
    loading.value = false
  }
}

async function validateClass() {
  if (!homeroomClass.value?.id) return
  busy.value = true
  try {
    await validateHomeroomReportCards({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
    })
    ui.showToast('Nilai & rekap absensi kelas berhasil divalidasi.')
    await loadData()
  } catch (err) {
    ui.showToast(err.message || 'Gagal memvalidasi E-Rapor kelas.')
  } finally {
    busy.value = false
  }
}

async function forwardToTu() {
  if (!homeroomClass.value?.id) return
  busy.value = true
  try {
    await forwardHomeroomReportCardsToTu({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
    })
    ui.showToast('E-Rapor kelas berhasil diteruskan ke TU.')
    await loadData()
  } catch (err) {
    ui.showToast(err.message || 'Gagal meneruskan E-Rapor ke TU.')
  } finally {
    busy.value = false
  }
}

async function printSingle(rc) {
  busy.value = true
  try {
    await printReportCard(rc.id, {
      raporMode: settings.raporMode || 'semester',
      endorsementPlace: settings.endorsementPlace || undefined,
      endorsementDate: settings.endorsementDate || undefined,
      principalTitle: settings.principalTitle || undefined,
      principalName: settings.principalName || undefined,
      principalNip: settings.principalNip || undefined,
    })
    ui.showToast(`E-Rapor ${rc.student?.name || ''} dicetak & diterbitkan ke siswa.`)
    await loadData()
  } catch (err) {
    ui.showToast(err.message || 'Gagal mencetak E-Rapor siswa.')
  } finally {
    busy.value = false
  }
}

async function printAllClass() {
  if (!homeroomClass.value?.id) return
  busy.value = true
  try {
    await printClassReportCards(homeroomClass.value.id, {
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
      endorsementPlace: settings.endorsementPlace || undefined,
      endorsementDate: settings.endorsementDate || undefined,
      principalTitle: settings.principalTitle || undefined,
      principalName: settings.principalName || undefined,
      principalNip: settings.principalNip || undefined,
    })
    ui.showToast(`Seluruh E-Rapor ${homeroomClass.value.name} dicetak & diterbitkan ke siswa.`)
    await loadData()
  } catch (err) {
    ui.showToast(err.message || 'Gagal mencetak massal E-Rapor kelas.')
  } finally {
    busy.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  () => {
    if (ctx.activeAcademicYear.value?.activeSemester) semester.value = ctx.activeAcademicYear.value.activeSemester
    loadData()
  },
  { immediate: true }
)
</script>
