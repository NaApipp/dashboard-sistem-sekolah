<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import {
  Users,
  GraduationCap,
  Download,
  FileSpreadsheet,
  Info,
  CheckCircle2,
} from 'lucide-vue-next'
import { http } from '../../services/http'
import { getTeacherImportTemplate, importTeachers } from '../../services/api/guru'
import { getKelasList, enrollStudents } from '../../services/api/kelas'

const route = useRoute()
const schoolSlug = computed(
  () => route.params.schoolSlug || route.params.tenantSlug || 'sma-testing'
)

const currentMode = ref('siswa') // 'siswa' | 'guru'
const autoCreateAccount = ref(true)
const updateExisting = ref(true)
const selectedFile = ref(null)
const selectedFileName = ref('')
const isImported = ref(false)
const uploading = ref(false)
const downloading = ref(false)
const errorMessage = ref('')

// Penempatan kelas siswa (manual / batch setelah impor)
const classesList = ref([])
const targetClassId = ref('')
const enrolling = ref(false)
const enrollSummary = ref('')

const importResult = ref(null)
const toast = ref({ visible: false, message: '' })
let toastTimer = null

const siswaColumns = [
  '1. NISN *',
  '2. Nama_Lengkap *',
  '3. Gender (L/P) *',
  '4. Tgl_Lahir (DDMMYYYY) *',
  '5. Status',
  '6. Biodata_Opsional',
]

const guruColumns = [
  '1. nip *',
  '2. email',
  '3. name *',
  '4. tanggal_lahir *',
  '5. subjects (kode mapel)',
]

const fallbackSiswaRows = [
  {
    row: 2,
    identitas: '0094518821',
    nama: 'Aulia Rahmawati',
    info: 'Penempatan via Kelas & Rombel',
    tglLahir: '18032010',
    passwordAwal: '180310 (ddmmyy)',
    status: 'Contoh Template',
    warning: false,
  },
  {
    row: 3,
    identitas: '0094518822',
    nama: 'Bagas Pratama',
    info: 'Penempatan via Kelas & Rombel',
    tglLahir: '05112010',
    passwordAwal: '051110 (ddmmyy)',
    status: 'Contoh Template',
    warning: false,
  },
]

const fallbackGuruRows = [
  {
    row: 2,
    identitas: '199001012020011001',
    nama: 'Budi Wijaya, S.Pd.',
    info: 'MTK01, FIS01',
    tglLahir: '010190',
    passwordAwal: '010190 (ddmmyy)',
    status: 'Contoh Template',
    warning: false,
  },
]

const isSiswa = computed(() => currentMode.value === 'siswa')
const activeColumns = computed(() => (isSiswa.value ? siswaColumns : guruColumns))

const insertedList = computed(() => {
  const res = importResult.value
  if (!res) return []
  if (Array.isArray(res.inserted)) return res.inserted
  if (Array.isArray(res.created)) return res.created
  if (Array.isArray(res.items)) return res.items
  return []
})

const insertedIds = computed(() => {
  return insertedList.value
    .map((item) => item?.id || item?._id || item?.studentId || (typeof item === 'string' ? item : ''))
    .filter(Boolean)
})

const activeRows = computed(() => {
  const res = importResult.value
  if (!res) return isSiswa.value ? fallbackSiswaRows : fallbackGuruRows

  const rows = []
  const errors = Array.isArray(res.errors) ? res.errors : []

  insertedList.value.forEach((item, idx) => {
    const subjectsText = Array.isArray(item?.subjects)
      ? item.subjects.map((s) => s?.code || s?.name || s).join(', ')
      : (item?.subjects || item?.email || 'Akun guru aktif')

    rows.push({
      row: item?.row ?? idx + 2,
      identitas: item?.nisn || item?.nip || item?.identifier || item?.id || '-',
      nama: item?.name || item?.nama || 'Tersimpan',
      info: isSiswa.value ? 'Belum di-enroll kelas' : subjectsText,
      tglLahir: item?.tanggal_lahir || '-',
      passwordAwal: 'ddmmyy (awal)',
      status: 'Tersimpan',
      warning: false,
    })
  })

  errors.forEach((err, idx) => {
    rows.push({
      row: err?.row ?? insertedList.value.length + idx + 2,
      identitas: err?.identifier || '-',
      nama: 'Gagal diproses',
      info: '-',
      tglLahir: '-',
      passwordAwal: '-',
      status: err?.message || 'Error validasi',
      warning: true,
    })
  })

  return rows
})

function showToast(msg) {
  toast.value = { visible: true, message: msg }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3000)
}

function switchExcelTab(mode) {
  currentMode.value = mode
  selectedFile.value = null
  selectedFileName.value = ''
  importResult.value = null
  enrollSummary.value = ''
  errorMessage.value = ''
  isImported.value = false
}

function handleExcelSelect(event) {
  const file = event.target?.files?.[0]
  if (!file) return
  selectedFile.value = file
  selectedFileName.value = file.name
  importResult.value = null
  enrollSummary.value = ''
  errorMessage.value = ''
  isImported.value = false
  showToast(`File "${file.name}" siap diimpor.`)
  event.target.value = ''
}

async function downloadTemplate() {
  downloading.value = true
  errorMessage.value = ''
  try {
    const res = isSiswa.value
      ? await http('/students/import/template', { responseType: 'blob' })
      : await getTeacherImportTemplate()

    if (res instanceof Blob) {
      const url = URL.createObjectURL(res)
      const a = document.createElement('a')
      a.href = url
      a.download = isSiswa.value ? 'Template_Impor_Siswa.xlsx' : 'Template_Impor_Guru.xlsx'
      a.click()
      URL.revokeObjectURL(url)
      showToast(`Template ${isSiswa.value ? 'Siswa' : 'Guru'} berhasil diunduh.`)
    } else {
      showToast('Template berhasil diminta dari server.')
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal mengunduh template dari server.'
  } finally {
    downloading.value = false
  }
}

async function confirmExcelImport() {
  if (!selectedFile.value) {
    errorMessage.value = 'Pilih file .xlsx, .xls, atau .csv terlebih dahulu.'
    return
  }

  uploading.value = true
  errorMessage.value = ''
  enrollSummary.value = ''

  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)

    const rawRes = isSiswa.value
      ? await http('/students/import', {
          method: 'POST',
          headers: {},
          body: formData,
        })
      : await importTeachers(formData)

    const payload = rawRes?.data || rawRes
    importResult.value = payload
    isImported.value = true

    const okCount = payload?.successCount ?? insertedList.value.length
    const failCount = payload?.failedCount ?? payload?.errors?.length ?? 0
    showToast(`Impor selesai: ${okCount} berhasil, ${failCount} gagal.`)
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memproses impor Excel.'
  } finally {
    uploading.value = false
  }
}

async function enrollImportedStudents() {
  if (!targetClassId.value || insertedIds.value.length === 0) return
  enrolling.value = true
  errorMessage.value = ''
  enrollSummary.value = ''

  try {
    const uniqueIds = [...new Set(insertedIds.value)]
    let totalEnrolled = 0

    for (let i = 0; i < uniqueIds.length; i += 100) {
      const chunk = uniqueIds.slice(i, i + 100)
      const res = await enrollStudents(targetClassId.value, chunk)
      const data = res?.data || res
      totalEnrolled += Number(data?.enrolledCount ?? chunk.length)
    }

    enrollSummary.value = `${totalEnrolled} siswa hasil impor berhasil di-enroll ke rombel.`
    showToast(enrollSummary.value)
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal mendaftarkan siswa ke kelas.'
  } finally {
    enrolling.value = false
  }
}

async function loadClasses() {
  try {
    const res = await getKelasList({ limit: 100 })
    classesList.value = Array.isArray(res) ? res : (res?.data || [])
  } catch {
    classesList.value = []
  }
}

onMounted(() => {
  if (window.location.hash === '#guru') {
    currentMode.value = 'guru'
  }
  loadClasses()
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Page Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Unggah &amp; Impor Data Excel (.xlsx / .xls)
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Impor massal data induk siswa dan guru (maks. 4 MB / 500 baris). Penempatan kelas siswa dilakukan terpisah lewat menu Rombel atau aksi enroll hasil impor.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <RouterLink
          :to="`/${schoolSlug}/sekolah/siswa`"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors duration-state-change"
        >
          <Users class="w-4 h-4" />
          <span>Lihat Data Siswa</span>
        </RouterLink>
        <RouterLink
          :to="`/${schoolSlug}/sekolah/guru`"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors duration-state-change"
        >
          <GraduationCap class="w-4 h-4" />
          <span>Lihat Data Guru</span>
        </RouterLink>
      </div>
    </div>

    <!-- Mode Switcher: Siswa vs Guru -->
    <div class="inline-flex p-1 rounded-xl bg-surface-subtle border border-border self-start">
      <button
        type="button"
        :class="[
          'px-4 py-2 rounded-lg font-label text-label-md flex items-center gap-2 cursor-pointer transition-colors duration-state-change',
          isSiswa
            ? 'bg-surface text-text-primary shadow-sm'
            : 'text-on-surface-subtle hover:text-text-primary',
        ]"
        @click="switchExcelTab('siswa')"
      >
        <Users :class="['w-4 h-4', isSiswa ? 'text-primary' : '']" />
        <span>Impor Excel Data Siswa</span>
      </button>
      <button
        type="button"
        :class="[
          'px-4 py-2 rounded-lg font-label text-label-md flex items-center gap-2 cursor-pointer transition-colors duration-state-change',
          !isSiswa
            ? 'bg-surface text-text-primary shadow-sm'
            : 'text-on-surface-subtle hover:text-text-primary',
        ]"
        @click="switchExcelTab('guru')"
      >
        <GraduationCap :class="['w-4 h-4', !isSiswa ? 'text-primary' : '']" />
        <span>Impor Excel Data Guru &amp; Staf</span>
      </button>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/30 bg-error/10 text-error font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Upload & Template Section -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
      <!-- Upload Dropzone -->
      <section class="lg:col-span-7 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              {{ isSiswa ? '1. Unggah Berkas Excel Data Siswa' : '1. Unggah Berkas Excel Data Guru & Staf' }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Format yang didukung:
              <span class="font-mono text-mono-sm text-text-primary">.xlsx</span>,
              <span class="font-mono text-mono-sm text-text-primary">.xls</span>, atau
              <span class="font-mono text-mono-sm text-text-primary">.csv</span> (maks. 4 MB / 500 baris).
            </p>
          </div>
          <button
            type="button"
            :disabled="downloading"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface-subtle hover:bg-border/40 font-label text-label-sm text-on-surface-subtle cursor-pointer disabled:opacity-50 shrink-0 transition-colors duration-state-change"
            @click="downloadTemplate"
          >
            <Download class="w-4 h-4 text-primary" />
            <span>{{ downloading ? 'Mengunduh...' : (isSiswa ? 'Unduh Template Siswa.xlsx' : 'Unduh Template Guru.xlsx') }}</span>
          </button>
        </div>

        <label
          for="excel-file-input"
          class="group relative flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed border-border-strong hover:border-primary bg-surface-subtle/60 hover:bg-primary-soft/40 transition-colors cursor-pointer text-center"
        >
          <input
            id="excel-file-input"
            type="file"
            accept=".xlsx,.xls,.csv"
            class="sr-only"
            @change="handleExcelSelect"
          >
          <div class="w-12 h-12 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center">
            <FileSpreadsheet class="w-6 h-6" />
          </div>
          <div class="space-y-1">
            <p class="font-label text-label-lg text-text-primary">
              Seret file Excel ke sini, atau <span class="text-primary underline">pilih dari komputer</span>
            </p>
            <p class="font-body text-body-sm text-on-surface-subtle">
              <template v-if="selectedFileName">
                File dipilih: <span class="font-mono text-mono-sm text-text-primary">{{ selectedFileName }}</span> (Siap diimpor)
              </template>
              <template v-else>
                Belum ada file dipilih • Gunakan template resmi agar kolom sesuai API.
              </template>
            </p>
          </div>
        </label>

        <!-- Options -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <label class="flex items-start gap-2.5 p-3 rounded-lg border border-border bg-surface cursor-pointer">
            <input
              v-model="autoCreateAccount"
              type="checkbox"
              class="mt-0.5 rounded border-border text-primary focus:ring-primary"
            >
            <span class="text-body-sm">
              <span class="block font-label text-label-md text-text-primary">Akun login otomatis (backend)</span>
              <span class="text-text-secondary">Username NISN/NIP &amp; password awal format 6 digit ddmmyy.</span>
            </span>
          </label>
          <label class="flex items-start gap-2.5 p-3 rounded-lg border border-border bg-surface cursor-pointer">
            <input
              v-model="updateExisting"
              type="checkbox"
              class="mt-0.5 rounded border-border text-primary focus:ring-primary"
            >
            <span class="text-body-sm">
              <span class="block font-label text-label-md text-text-primary">Partial success &amp; laporan error</span>
              <span class="text-text-secondary">Baris valid tetap masuk; baris bermasalah tampil di tabel hasil.</span>
            </span>
          </label>
        </div>
      </section>

      <!-- Column Guide & Summary -->
      <aside class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <div class="space-y-3">
          <h2 class="font-headline text-title-lg text-text-primary">2. Struktur Kolom Template</h2>
          <p class="font-body text-body-sm text-text-secondary">
            Baris pertama (header) file {{ isSiswa ? 'siswa' : 'guru' }} mengikuti template resmi backend:
          </p>
          <div class="grid grid-cols-2 gap-2 font-mono text-mono-sm">
            <div
              v-for="col in activeColumns"
              :key="col"
              class="px-3 py-2 rounded-lg bg-surface-subtle text-on-surface-subtle border border-border"
            >
              {{ col }}
            </div>
          </div>
        </div>

        <div class="p-3.5 rounded-lg bg-primary-soft border border-primary/20 text-on-primary-soft text-body-sm flex items-start gap-2.5">
          <Info class="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Tanggal lahir di file impor mendukung <span class="font-mono text-mono-sm">ddmmyy</span>, <span class="font-mono text-mono-sm">YYYY-MM-DD</span>, atau <span class="font-mono text-mono-sm">DD/MM/YYYY</span>.
          </span>
        </div>
      </aside>
    </div>

    <!-- Hasil Impor & Enroll Kelas (Manual / Batch) -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-gutter-lg py-4 border-b border-border flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">3. Hasil Impor &amp; Penempatan Kelas</h2>
          <p class="font-body text-body-sm text-text-secondary">
            <template v-if="importResult">
              Total: {{ importResult.totalRows ?? activeRows.length }} • Berhasil: {{ importResult.successCount ?? 0 }} • Gagal: {{ importResult.failedCount ?? 0 }}
            </template>
            <template v-else>
              Unggah file lalu klik <strong>Proses &amp; Simpan Data Excel</strong> untuk melihat hasil backend.
            </template>
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <RouterLink
            :to="`/${schoolSlug}/sekolah/akun`"
            class="px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors duration-state-change"
          >
            Cek Kelola Akun
          </RouterLink>
          <button
            type="button"
            :disabled="uploading || !selectedFile"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50 transition-colors duration-state-change"
            @click="confirmExcelImport"
          >
            <CheckCircle2 class="w-4 h-4" />
            <span>{{ uploading ? 'Mengimpor...' : 'Proses & Simpan Data Excel' }}</span>
          </button>
        </div>
      </div>

      <!-- Baris Enroll Manual untuk Siswa Hasil Impor -->
      <div
        v-if="isSiswa && insertedIds.length > 0"
        class="px-gutter-lg py-3 bg-surface-subtle border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div class="text-body-sm text-text-primary">
          <strong>{{ insertedIds.length }} siswa</strong> siap dimasukkan ke kelas via <span class="font-mono text-xs">POST /classes/:id/students</span>:
          <span v-if="enrollSummary" class="ml-2 text-primary font-medium">{{ enrollSummary }}</span>
        </div>
        <div class="flex items-center gap-2">
          <select
            v-model="targetClassId"
            class="rounded-md border border-border bg-surface px-3 py-1.5 text-body-sm text-text-primary"
          >
            <option value="">-- Pilih Kelas Rombel --</option>
            <option v-for="cls in classesList" :key="cls.id || cls._id" :value="cls.id || cls._id">
              {{ cls.name || cls.nama }}
            </option>
          </select>
          <button
            type="button"
            :disabled="!targetClassId || enrolling"
            @click="enrollImportedStudents"
            class="px-3.5 py-1.5 rounded-md bg-secondary text-on-secondary font-label text-label-sm disabled:opacity-50 cursor-pointer"
          >
            {{ enrolling ? 'Menyimpan...' : 'Enroll ke Kelas' }}
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Baris</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">
                {{ isSiswa ? 'NISN (Username)' : 'NIP (Username)' }}
              </th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">
                {{ isSiswa ? 'Nama Lengkap' : 'Nama & Gelar' }}
              </th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">
                {{ isSiswa ? 'Kelas / Rombel' : 'Mapel / Email' }}
              </th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tgl Lahir</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Awal</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Validasi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="item in activeRows"
              :key="`${item.row}-${item.identitas}`"
              :class="item.warning ? 'bg-warning-soft/20' : ''"
            >
              <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">{{ item.row }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ item.identitas }}</td>
              <td class="px-4 py-3 font-medium text-text-primary">{{ item.nama }}</td>
              <td class="px-4 py-3">{{ item.info }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm">{{ item.tglLahir }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm text-primary">{{ item.passwordAwal }}</td>
              <td class="px-4 py-3">
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full font-label text-label-sm',
                    item.warning
                      ? 'bg-warning-soft text-on-warning-soft'
                      : 'bg-success-soft text-on-success-soft',
                  ]"
                >
                  {{ isImported && !item.warning ? 'Tersimpan' : item.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>