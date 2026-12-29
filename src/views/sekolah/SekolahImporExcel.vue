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

const route = useRoute()
const schoolSlug = computed(
  () => route.params.schoolSlug || route.params.tenantSlug || 'sma-testing'
)

const currentMode = ref('siswa') // 'siswa' | 'guru'
const autoCreateAccount = ref(true)
const updateExisting = ref(true)
const selectedFileName = ref('')
const isImported = ref(false)

const toast = ref({
  visible: false,
  message: '',
})
let toastTimer = null

const siswaColumns = [
  '1. NISN *',
  '2. NIS',
  '3. Nama_Lengkap *',
  '4. Tgl_Lahir (DDMMYYYY) *',
  '5. Kelas_Rombel *',
  '6. Nama_Wali_Murid',
]

const guruColumns = [
  '1. NIP_NUPTK *',
  '2. Nama_Gelar *',
  '3. Tgl_Lahir (DDMMYYYY) *',
  '4. Jabatan *',
  '5. Mapel_Utama',
  '6. Status_Pegawai',
]

const siswaPreviewRows = [
  {
    row: 2,
    identitas: '0094518821',
    nama: 'Aulia Rahmawati',
    info: 'X IPA 1',
    tglLahir: '18-03-2010',
    passwordAwal: '2118032010',
    status: 'Valid',
    warning: false,
  },
  {
    row: 3,
    identitas: '0094518822',
    nama: 'Bagas Pratama',
    info: 'X IPA 1',
    tglLahir: '05-11-2010',
    passwordAwal: '2205112010',
    status: 'Valid',
    warning: false,
  },
  {
    row: 4,
    identitas: '0094518823',
    nama: 'Citra Kirana',
    info: 'X IPS 2',
    tglLahir: 'Kosong',
    passwordAwal: '-',
    status: 'Tgl lahir wajib diisi',
    warning: true,
  },
]

const guruPreviewRows = [
  {
    row: 2,
    identitas: '199103152019031008',
    nama: 'Dimas Saputra, S.Pd',
    info: 'Fisika • Guru Mapel',
    tglLahir: '15-03-1991',
    passwordAwal: '0815031991',
    status: 'Valid',
    warning: false,
  },
  {
    row: 3,
    identitas: '198811242015022001',
    nama: 'Siti Nurhaliza, M.Pd',
    info: 'Bahasa Inggris • Guru Mapel',
    tglLahir: '24-11-1988',
    passwordAwal: '0124111988',
    status: 'Valid',
    warning: false,
  },
]

const isSiswa = computed(() => currentMode.value === 'siswa')
const activeColumns = computed(() => (isSiswa.value ? siswaColumns : guruColumns))
const activeRows = computed(() => (isSiswa.value ? siswaPreviewRows : guruPreviewRows))

function showToast(msg) {
  toast.value = { visible: true, message: msg }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3000)
}

function switchExcelTab(mode) {
  currentMode.value = mode
}

function handleExcelSelect(event) {
  const file = event.target?.files?.[0]
  if (!file) return
  selectedFileName.value = file.name
  isImported.value = false
  showToast(`File Excel "${file.name}" berhasil dimuat untuk pratinjau.`)
  event.target.value = ''
}

function downloadTemplate() {
  showToast(
    isSiswa.value
      ? 'Mengunduh Template_Impor_Siswa.xlsx'
      : 'Mengunduh Template_Impor_Guru.xlsx'
  )
}

function confirmExcelImport() {
  isImported.value = true
  showToast(
    isSiswa.value
      ? '41 data siswa dari Excel berhasil disimpan & akun massal siap digunakan.'
      : '12 data guru dari Excel berhasil disimpan & akun massal siap digunakan.'
  )
}

onMounted(() => {
  if (window.location.hash === '#guru') {
    currentMode.value = 'guru'
  }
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
          Impor massal data induk siswa dan guru dari file Excel Dapodik atau template SIMS, lengkap dengan validasi kolom dan pratinjau akun otomatis.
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
              <span class="font-mono text-mono-sm text-text-primary">.csv</span> (maks. 10 MB).
            </p>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface-subtle hover:bg-border/40 font-label text-label-sm text-on-surface-subtle cursor-pointer shrink-0 transition-colors duration-state-change"
            @click="downloadTemplate"
          >
            <Download class="w-4 h-4 text-primary" />
            <span>{{ isSiswa ? 'Unduh Template Siswa.xlsx' : 'Unduh Template Guru.xlsx' }}</span>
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
                File dipilih: <span class="font-mono text-mono-sm text-text-primary">{{ selectedFileName }}</span> (Siap diproses)
              </template>
              <template v-else-if="isSiswa">
                Contoh terpilih: <span class="font-mono text-mono-sm text-text-primary">Data_Siswa_TA2026_2027.xlsx</span> (42 baris siap validasi)
              </template>
              <template v-else>
                Contoh terpilih: <span class="font-mono text-mono-sm text-text-primary">Data_Guru_GTK_2026.xlsx</span> (12 baris siap validasi)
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
              <span class="block font-label text-label-md text-text-primary">Buat akun login otomatis</span>
              <span class="text-text-secondary">Username NISN/NIP &amp; password 2 digit akhir + tgl lahir (DDMMYYYY).</span>
            </span>
          </label>
          <label class="flex items-start gap-2.5 p-3 rounded-lg border border-border bg-surface cursor-pointer">
            <input
              v-model="updateExisting"
              type="checkbox"
              class="mt-0.5 rounded border-border text-primary focus:ring-primary"
            >
            <span class="text-body-sm">
              <span class="block font-label text-label-md text-text-primary">Perbarui data jika NISN/NIP ada</span>
              <span class="text-text-secondary">Lewati duplikasi dan perbarui kelas atau jabatan terbaru.</span>
            </span>
          </label>
        </div>
      </section>

      <!-- Column Guide & Summary -->
      <aside class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <div class="space-y-3">
          <h2 class="font-headline text-title-lg text-text-primary">2. Struktur Kolom Wajib Excel</h2>
          <p class="font-body text-body-sm text-text-secondary">
            Pastikan baris pertama (header) file Excel {{ isSiswa ? 'siswa' : 'guru' }} memuat kolom berikut agar terbaca otomatis:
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
            Format tanggal lahir pada Excel disarankan teks <span class="font-mono text-mono-sm">DDMMYYYY</span> (misal <span class="font-mono text-mono-sm">14052009</span>) agar generator password akun massal berjalan akurat.
          </span>
        </div>
      </aside>
    </div>

    <!-- Excel Preview Table -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-gutter-lg py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">3. Pratinjau &amp; Validasi Baris Excel</h2>
          <p class="font-body text-body-sm text-text-secondary">
            <template v-if="isSiswa">
              Menampilkan sampel dari <span class="font-medium text-text-primary">{{ selectedFileName || 'Data_Siswa_TA2026_2027.xlsx' }}</span> • {{ isImported ? '41 Tersimpan, 1 Perlu Perbaikan.' : '41 Valid, 1 Perlu Perbaikan.' }}
            </template>
            <template v-else>
              Menampilkan sampel dari <span class="font-medium text-text-primary">{{ selectedFileName || 'Data_Guru_GTK_2026.xlsx' }}</span> • {{ isImported ? '12 Tersimpan, 0 Bermasalah.' : '12 Valid, 0 Bermasalah.' }}
            </template>
          </p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <RouterLink
            :to="`/${schoolSlug}/sekolah/akun`"
            class="px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors duration-state-change"
          >
            Cek Kelola Akun
          </RouterLink>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md cursor-pointer transition-colors duration-state-change"
            @click="confirmExcelImport"
          >
            <CheckCircle2 class="w-4 h-4" />
            <span>Proses &amp; Simpan Data Excel</span>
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
                {{ isSiswa ? 'Kelas' : 'Mapel / Jabatan' }}
              </th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tgl Lahir</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Awal</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Validasi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="item in activeRows"
              :key="item.row"
              :class="item.warning ? 'bg-warning-soft/20' : ''"
            >
              <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">{{ item.row }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ item.identitas }}</td>
              <td class="px-4 py-3 font-medium text-text-primary">{{ item.nama }}</td>
              <td class="px-4 py-3">{{ item.info }}</td>
              <td
                :class="[
                  'px-4 py-3 font-mono text-mono-sm',
                  item.tglLahir === 'Kosong' ? 'text-error' : '',
                ]"
              >
                {{ item.tglLahir }}
              </td>
              <td
                :class="[
                  'px-4 py-3 font-mono text-mono-sm',
                  item.passwordAwal === '-' ? 'text-text-secondary' : 'text-primary',
                ]"
              >
                {{ item.passwordAwal }}
              </td>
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