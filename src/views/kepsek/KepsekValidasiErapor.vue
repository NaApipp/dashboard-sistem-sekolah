<script setup>
import { computed, reactive, ref, onMounted } from 'vue'
import {
  getPrincipalReportCards,
  getPrincipalReportCardById,
  getPrincipalReportCardSettings,
  updatePrincipalReportCardSettings,
} from '../../services/api/kepsek'

const reportCards = ref([])
const loading = ref(true)
const error = ref('')
const semesterFilter = ref('')
const statusFilter = ref('')
const searchQuery = ref('')

const settingsOpen = ref(false)
const settingsSaving = ref(false)
const settingsForm = reactive({
  raporMode: 'semester',
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
})

const classDetail = ref(null)
const studentDetail = ref(null)
const detailLoading = ref(false)
const toastMessage = ref('')
let toastTimer = null

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2800)
}

const groupedClasses = computed(() => {
  const map = new Map()
  for (const rc of reportCards.value) {
    const clsId = rc.class?.id || rc.class?.name || 'unknown'
    if (!map.has(clsId)) {
      map.set(clsId, {
        key: clsId,
        className: rc.class?.name || 'Tanpa Kelas',
        grade: rc.class?.grade || '-',
        homeroomName: rc.homeroomTeacher?.name || '-',
        academicYear: rc.academicYear?.year || '-',
        semester: rc.semester || '-',
        items: [],
        validated: 0,
        forwarded: 0,
        published: 0,
        scoreSum: 0,
        scoreCount: 0,
      })
    }
    const g = map.get(clsId)
    g.items.push(rc)
    if (rc.status === 'published') g.published += 1
    else if (rc.status === 'forwarded_to_tu') g.forwarded += 1
    else if (rc.status === 'validated') g.validated += 1
    if (rc.averageScore !== null && rc.averageScore !== undefined && !Number.isNaN(Number(rc.averageScore))) {
      g.scoreSum += Number(rc.averageScore)
      g.scoreCount += 1
    }
  }
  return [...map.values()].map((g) => ({
    ...g,
    totalStudents: g.items.length,
    averageScore: g.scoreCount > 0 ? g.scoreSum / g.scoreCount : null,
  }))
})

const filteredClasses = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return groupedClasses.value.filter((g) => {
    if (!q) return true
    return `${g.className} ${g.homeroomName} ${g.grade}`.toLowerCase().includes(q)
  })
})

const kpiCounts = computed(() => {
  let validated = 0
  let forwarded = 0
  let published = 0
  for (const rc of reportCards.value) {
    if (rc.status === 'published') published += 1
    else if (rc.status === 'forwarded_to_tu') forwarded += 1
    else if (rc.status === 'validated') validated += 1
  }
  return {
    classes: groupedClasses.value.length,
    total: reportCards.value.length,
    validated,
    forwarded,
    published,
  }
})

function formatScore(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '-'
  return Number(val).toFixed(1).replace('.', ',')
}

function formatStatusLabel(status) {
  if (status === 'published') return 'Diterbitkan'
  if (status === 'forwarded_to_tu') return 'Diteruskan ke TU'
  if (status === 'validated') return 'Divalidasi'
  return status || '-'
}

function statusBadgeClass(status) {
  if (status === 'published') return 'bg-green-100 text-green-800'
  if (status === 'forwarded_to_tu') return 'bg-amber-100 text-amber-800'
  return 'bg-blue-50 text-blue-800'
}

async function fetchReportCards() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 100 }
    if (semesterFilter.value) params.semester = semesterFilter.value
    if (statusFilter.value) params.status = statusFilter.value
    const res = await getPrincipalReportCards(params)
    reportCards.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar E-Rapor.'
  } finally {
    loading.value = false
  }
}

async function fetchSettings() {
  try {
    const res = await getPrincipalReportCardSettings()
    const data = res?.data || res
    if (data) {
      settingsForm.raporMode = data.raporMode || 'semester'
      settingsForm.endorsementPlace = data.endorsementPlace || ''
      settingsForm.endorsementDate = data.endorsementDate || ''
      settingsForm.principalTitle = data.principalTitle || 'Kepala Sekolah'
      settingsForm.principalName = data.principalName || ''
      settingsForm.principalNip = data.principalNip || ''
    }
  } catch {
    // ignore if settings not yet configured
  }
}

async function saveSettings() {
  settingsSaving.value = true
  try {
    await updatePrincipalReportCardSettings({
      raporMode: settingsForm.raporMode,
      endorsementPlace: settingsForm.endorsementPlace || null,
      endorsementDate: settingsForm.endorsementDate || null,
      principalTitle: settingsForm.principalTitle || 'Kepala Sekolah',
      principalName: settingsForm.principalName || null,
      principalNip: settingsForm.principalNip || null,
    })
    settingsOpen.value = false
    showToast('Pengaturan administrasi & pengesahan E-Rapor berhasil disimpan.')
  } catch (err) {
    showToast(err.message || 'Gagal menyimpan pengaturan E-Rapor.')
  } finally {
    settingsSaving.value = false
  }
}

async function openStudentReport(rc) {
  detailLoading.value = true
  try {
    const res = await getPrincipalReportCardById(rc.id)
    studentDetail.value = res?.data || res
  } catch {
    studentDetail.value = rc
  } finally {
    detailLoading.value = false
  }
}

onMounted(() => {
  fetchReportCards()
  fetchSettings()
})
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring &amp; Pengaturan E-Rapor</h1>
        <p class="text-xs text-slate-500">
          Mode Rapor: <span class="font-semibold capitalize">{{ settingsForm.raporMode === 'promotion' ? 'Kenaikan Kelas' : 'Semester' }}</span>
          • Pantau status validasi wali kelas hingga terbit ke siswa
        </p>
      </div>
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="settingsOpen = true"
        >
          Pengaturan Pengesahan
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan Validasi Rapor" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total E-Rapor</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ kpiCounts.total }}</span>
        <span class="text-xs text-slate-500">{{ kpiCounts.classes }} kelas tercatat</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Divalidasi Wali</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ kpiCounts.validated }}</span>
        <span class="text-xs text-slate-500">Menunggu diteruskan / cetak</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Diteruskan ke TU</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ kpiCounts.forwarded }}</span>
        <span class="text-xs text-amber-800">Siap diproses TU</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Sudah Diterbitkan</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ kpiCounts.published }}</span>
        <span class="text-xs text-green-800">Tersedia di portal siswa</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-semibold text-base text-slate-900">Rekap E-Rapor Per Kelas</h2>
          <p class="text-xs text-slate-500">Validasi &amp; penerbitan dilakukan oleh wali kelas; kepala sekolah mengelola pengaturan pengesahan.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Cari kelas atau wali..."
            class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-3"
          />
          <select
            v-model="semesterFilter"
            @change="fetchReportCards"
            aria-label="Filter Semester"
            class="rounded-lg border border-slate-200 text-xs font-medium py-1.5 px-2.5"
          >
            <option value="">Semua Semester</option>
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </select>
          <select
            v-model="statusFilter"
            @change="fetchReportCards"
            aria-label="Filter Status"
            class="rounded-lg border border-slate-200 text-xs font-medium py-1.5 px-2.5"
          >
            <option value="">Semua Status</option>
            <option value="validated">Divalidasi</option>
            <option value="forwarded_to_tu">Diteruskan ke TU</option>
            <option value="published">Diterbitkan</option>
          </select>
        </div>
      </div>

      <div v-if="loading" class="p-12 text-center text-sm text-slate-500">Memuat data E-Rapor...</div>

      <div v-else-if="error" class="p-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-red-700">{{ error }}</p>
        <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchReportCards">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="filteredClasses.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="py-3 px-4">Kelas</th>
              <th class="py-3 px-4">Wali Kelas</th>
              <th class="py-3 px-4 text-center">Jumlah Siswa</th>
              <th class="py-3 px-4 text-center">Rata-rata</th>
              <th class="py-3 px-4 text-center">Divalidasi</th>
              <th class="py-3 px-4 text-center">Ke TU</th>
              <th class="py-3 px-4 text-center">Terbit</th>
              <th class="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="row in filteredClasses" :key="row.key" class="hover:bg-slate-50">
              <td class="py-3.5 px-4">
                <p class="font-semibold text-slate-900">{{ row.className }}</p>
                <p class="text-xs text-slate-500 capitalize">{{ row.academicYear }} • {{ row.semester }}</p>
              </td>
              <td class="py-3.5 px-4">{{ row.homeroomName }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums">{{ row.totalStudents }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs font-semibold text-blue-600 tabular-nums">
                {{ formatScore(row.averageScore) }}
              </td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums">{{ row.validated }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums text-amber-700">{{ row.forwarded }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums text-green-700 font-semibold">{{ row.published }}</td>
              <td class="py-3.5 px-4 text-right">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium hover:bg-slate-200 cursor-pointer"
                  @click="classDetail = row"
                >
                  Lihat Siswa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Belum ada E-Rapor yang divalidasi atau diterbitkan.
      </div>
    </section>

    <!-- Modal Pengaturan Pengesahan Rapor (PUT /report-cards/settings) -->
    <div
      v-if="settingsOpen"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="settingsOpen = false"
    >
      <form
        @submit.prevent="saveSettings"
        class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-4"
      >
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">Pengaturan Administrasi &amp; Pengesahan Rapor</h2>
            <p class="text-xs text-slate-500">Tersimpan global untuk seluruh E-Rapor sekolah</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="settingsOpen = false">
            Tutup
          </button>
        </div>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Mode Rapor</span>
          <select v-model="settingsForm.raporMode" class="rounded-lg border border-slate-200 text-sm py-2 px-3">
            <option value="semester">Rapor Semester</option>
            <option value="promotion">Rapor Kenaikan Kelas / Kelulusan</option>
          </select>
        </label>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Kota Pengesahan</span>
            <input v-model="settingsForm.endorsementPlace" type="text" placeholder="Contoh: Jakarta" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Tanggal Pengesahan</span>
            <input v-model="settingsForm.endorsementDate" type="text" placeholder="Contoh: 20 Desember 2026" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
        </div>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Jabatan Penandatangan</span>
          <input v-model="settingsForm.principalTitle" type="text" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
        </label>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Nama Kepala Sekolah</span>
            <input v-model="settingsForm.principalName" type="text" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">NIP Kepala Sekolah</span>
            <input v-model="settingsForm.principalNip" type="text" class="rounded-lg border border-slate-200 text-sm font-mono py-2 px-3" />
          </label>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50 cursor-pointer"
            @click="settingsOpen = false"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="settingsSaving"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-50"
          >
            {{ settingsSaving ? 'Menyimpan...' : 'Simpan Pengaturan' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Modal Daftar Siswa di Kelas -->
    <div
      v-if="classDetail"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="classDetail = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-2xl w-full p-5 shadow-xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">E-Rapor Kelas {{ classDetail.className }}</h2>
            <p class="text-xs text-slate-500">Wali Kelas: {{ classDetail.homeroomName }} • {{ classDetail.totalStudents }} siswa</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="classDetail = null">Tutup</button>
        </div>
        <div class="divide-y divide-slate-200">
          <div
            v-for="rc in classDetail.items"
            :key="rc.id"
            class="py-3 flex items-center justify-between gap-3"
          >
            <div>
              <p class="text-sm font-medium text-slate-900">{{ rc.student?.name || '-' }}</p>
              <p class="font-mono text-xs text-slate-500">NISN: {{ rc.student?.nisn || '-' }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-mono text-xs font-semibold text-blue-600 tabular-nums">{{ formatScore(rc.averageScore) }}</span>
              <span class="px-2 py-0.5 rounded-full text-xs font-medium" :class="statusBadgeClass(rc.status)">
                {{ formatStatusLabel(rc.status) }}
              </span>
              <button
                type="button"
                class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                @click="openStudentReport(rc)"
              >
                Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Rapor Siswa -->
    <div
      v-if="studentDetail || detailLoading"
      class="fixed inset-0 z-[60] bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="studentDetail = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-2xl w-full p-5 shadow-xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div v-if="detailLoading" class="py-10 text-center text-sm text-slate-500">Memuat detail rapor...</div>
        <template v-else-if="studentDetail">
          <div class="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 class="font-semibold text-slate-900">{{ studentDetail.student?.name || '-' }}</h2>
              <p class="text-xs text-slate-500">
                {{ studentDetail.class?.name || '-' }} • Rata-rata: {{ formatScore(studentDetail.averageScore) }}
              </p>
            </div>
            <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="studentDetail = null">Tutup</button>
          </div>
          <div v-if="studentDetail.subjects?.length" class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-slate-100 border-b border-slate-200">
                  <th class="py-2 px-3">Mata Pelajaran</th>
                  <th class="py-2 px-3 text-center">Tugas</th>
                  <th class="py-2 px-3 text-center">UTS</th>
                  <th class="py-2 px-3 text-center">UAS</th>
                  <th class="py-2 px-3 text-center">Akhir</th>
                  <th class="py-2 px-3 text-center">Predikat</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr v-for="(s, idx) in studentDetail.subjects" :key="s.subjectId || idx">
                  <td class="py-2 px-3 font-medium text-slate-900">{{ s.subjectName }}</td>
                  <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.tugasScore) }}</td>
                  <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.utsScore) }}</td>
                  <td class="py-2 px-3 text-center tabular-nums">{{ formatScore(s.uasScore) }}</td>
                  <td class="py-2 px-3 text-center font-semibold tabular-nums">{{ formatScore(s.finalScore) }}</td>
                  <td class="py-2 px-3 text-center">{{ s.predicate || '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-if="studentDetail.homeroomNotes" class="p-3 rounded-lg bg-blue-50 text-xs text-slate-800">
            <p class="font-semibold text-blue-900 mb-1">Catatan Wali Kelas</p>
            <p>{{ studentDetail.homeroomNotes }}</p>
          </div>
        </template>
      </div>
    </div>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
