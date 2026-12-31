<script setup>
import { ref, computed, onMounted } from 'vue'
import { getAlumniList, updateAlumniMetadata, printAlumniCertificate } from '../../services/api/alumni'
import { getKelasList } from '../../services/api/kelas'

const loading = ref(false)
const saving = ref(false)
const printing = ref(false)
const apiReady = ref(true)
const printFallbackNotice = ref(false)
const errorMessage = ref('')

const alumniList = ref([])
const classOptions = ref([])
const meta = ref({ page: 1, limit: 50, total: 0 })

const filters = ref({
  search: '',
  graduationYear: '',
  classId: '',
  page: 1,
  limit: 50,
})

const selectedIds = ref([])

const showEditModal = ref(false)
const selectedAlumni = ref(null)
const editForm = ref({
  graduationDate: '',
  sklNumber: '',
  certificateNumber: '',
  notes: '',
})

const showPrintModal = ref(false)
const printType = ref('skl') // 'skl' | 'ijazah'
const printItems = ref([])

const getItemId = (item) => String(item?.studentId ?? item?.id ?? '')

const totalAlumni = computed(() => meta.value.total || alumniList.value.length)
const ijazahTerisi = computed(() =>
  alumniList.value.filter((item) => Boolean(item.certificateNumber)).length
)
const belumAdaIjazah = computed(() =>
  alumniList.value.filter((item) => !item.certificateNumber).length
)

const allSelected = computed(() => {
  if (!alumniList.value.length) return false
  return alumniList.value.every((item) => selectedIds.value.includes(getItemId(item)))
})

const selectedAlumniList = computed(() => {
  const idSet = new Set(selectedIds.value)
  return alumniList.value.filter((item) => idSet.has(getItemId(item)))
})

const extractClasses = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

function sanitizeErrorMessage(err, fallbackText) {
  const msg = String(err?.message || '').trim()
  if (!msg || msg.includes('<') || msg.includes('<!DOCTYPE')) return fallbackText
  return msg
}

function toggleSelectAll() {
  selectedIds.value = allSelected.value
    ? []
    : alumniList.value.map((item) => getItemId(item)).filter(Boolean)
}

function toggleSelectItem(item) {
  const id = getItemId(item)
  if (!id) return
  selectedIds.value = selectedIds.value.includes(id)
    ? selectedIds.value.filter((x) => x !== id)
    : [...selectedIds.value, id]
}

async function loadClasses() {
  try {
    const res = await getKelasList({ page: 1, limit: 100 })
    classOptions.value = extractClasses(res)
  } catch {
    classOptions.value = []
  }
}

async function loadAlumni() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getAlumniList(filters.value)
    apiReady.value = res.apiReady !== false
    alumniList.value = Array.isArray(res.data) ? res.data : []
    meta.value = res.meta || { page: 1, limit: filters.value.limit, total: alumniList.value.length }
    const validIds = new Set(alumniList.value.map((r) => getItemId(r)))
    selectedIds.value = selectedIds.value.filter((id) => validIds.has(id))
  } catch (err) {
    errorMessage.value = sanitizeErrorMessage(err, 'Gagal memuat data alumni.')
  } finally {
    loading.value = false
  }
}

function applyFilter() {
  filters.value.page = 1
  loadAlumni()
}

function resetFilter() {
  filters.value = { search: '', graduationYear: '', classId: '', page: 1, limit: 50 }
  selectedIds.value = []
  loadAlumni()
}

function openEditModal(item) {
  selectedAlumni.value = item
  editForm.value = {
    graduationDate: item.graduationDate || '',
    sklNumber: item.sklNumber || '',
    certificateNumber: item.certificateNumber || '',
    notes: item.notes || '',
  }
  showEditModal.value = true
}

function closeEditModal() {
  showEditModal.value = false
  selectedAlumni.value = null
}

async function submitEdit() {
  if (!selectedAlumni.value || !apiReady.value) return
  saving.value = true
  errorMessage.value = ''
  try {
    const studentId = selectedAlumni.value.studentId || selectedAlumni.value.id
    await updateAlumniMetadata(studentId, {
      graduationDate: editForm.value.graduationDate || null,
      sklNumber: editForm.value.sklNumber || null,
      certificateNumber: editForm.value.certificateNumber || null,
      notes: editForm.value.notes || null,
    })
    closeEditModal()
    await loadAlumni()
  } catch (err) {
    errorMessage.value = sanitizeErrorMessage(err, 'Gagal menyimpan metadata kelulusan.')
  } finally {
    saving.value = false
  }
}

function build16Subjects(item) {
  const base = Array.isArray(item.subjects) ? item.subjects.slice(0, 16) : []
  const defaults = [
    'Pendidikan Agama dan Budi Pekerti',
    'Pendidikan Pancasila',
    'Bahasa Indonesia',
    'Matematika',
    'Bahasa Inggris',
    'Sejarah',
    'Seni Budaya',
    'PJOK',
    'Fisika',
    'Kimia',
    'Biologi',
    'Ekonomi',
    'Sosiologi',
    'Geografi',
    'Informatika',
    'Muatan Lokal',
  ]
  return Array.from({ length: 16 }, (_, i) => ({
    name: base[i]?.name || defaults[i] || `Mata Pelajaran ${i + 1}`,
    score: base[i]?.score ?? item.averageScore ?? '',
  }))
}

function buildDoc(item, type) {
  const year = item.graduationYear || '2025/2026'
  const academicYearLabel = year.includes('/') ? year : `${Number(year) - 1 || 2025}/${year}`
  return {
    type,
    schoolName: item.schoolName || 'SMA TESTING NEW',
    npsn: item.npsn || '-',
    programKeahlian: item.programKeahlian || item.major || '-',
    kompetensiKeahlian: item.kompetensiKeahlian || item.className || item.class?.name || '-',
    academicYear: academicYearLabel,
    plenoDate: item.plenoDate || item.graduationDate || 'DD MM YYYY',
    skDecisionNumber: item.skDecisionNumber || '-',
    skDecisionDate: item.graduationDate || '-',
    sklNumber: item.sklNumber || '',
    certificateNumber: item.certificateNumber || '',
    studentName: item.name || '-',
    birthPlace: item.birthPlace || '-',
    birthDate: item.birthDate || item.tanggal_lahir || '-',
    parentName: item.parentName || '-',
    nis: item.nis || '-',
    nisn: item.nisn || '-',
    major: item.major || item.className || item.class?.name || '-',
    subjects: build16Subjects(item),
    averageScore: item.averageScore ?? '',
    place: item.endorsementPlace || 'Tempat',
    date: item.graduationDate || 'DD MM YYYY',
    principalName: item.principalName || 'Kepala Sekolah Testing New',
    principalNip: item.principalNip || '-',
  }
}

async function fetchPrintDoc(item, type) {
  const fallback = buildDoc(item, type)
  const studentId = item.studentId || item.id
  if (!studentId) return { doc: fallback, usedFallback: true }
  try {
    const res = await printAlumniCertificate(studentId, { type })
    const raw = res?.data && typeof res.data === 'object' ? res.data : null
    if (res?.fallback || !raw) return { doc: fallback, usedFallback: true }
    return { doc: { ...fallback, ...raw }, usedFallback: false }
  } catch {
    return { doc: fallback, usedFallback: true }
  }
}

async function openPrintPreview(item, type = 'skl') {
  printing.value = true
  printType.value = type
  printFallbackNotice.value = false
  try {
    const { doc, usedFallback } = await fetchPrintDoc(item, type)
    printFallbackNotice.value = usedFallback
    printItems.value = [doc]
    showPrintModal.value = true
  } finally {
    printing.value = false
  }
}

async function openBulkPrintPreview(type = 'skl') {
  if (!selectedAlumniList.value.length) return
  printing.value = true
  printType.value = type
  printFallbackNotice.value = false
  try {
    const results = await Promise.all(selectedAlumniList.value.map((item) => fetchPrintDoc(item, type)))
    printFallbackNotice.value = results.some((r) => r.usedFallback)
    printItems.value = results.map((r) => r.doc)
    showPrintModal.value = true
  } finally {
    printing.value = false
  }
}

function closePrintModal() {
  showPrintModal.value = false
  printItems.value = []
  printFallbackNotice.value = false
}

function triggerBrowserPrint() {
  window.print()
}

onMounted(async () => {
  await Promise.all([loadClasses(), loadAlumni()])
})
</script>

<template>
  <div class="p-6 space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Alumni &amp; Arsip Kelulusan</h1>
        <p class="text-sm text-slate-500">Kelola arsip lulusan per rombel, nomor SKL/Ijazah, dan cetak massal.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          :disabled="!selectedIds.length || printing"
          class="rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
          @click="openBulkPrintPreview('skl')"
        >
          Cetak Massal SKL ({{ selectedIds.length }})
        </button>
        <button
          type="button"
          :disabled="!selectedIds.length || printing"
          class="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
          @click="openBulkPrintPreview('ijazah')"
        >
          Cetak Massal Ijazah ({{ selectedIds.length }})
        </button>
      </div>
    </div>

    <div v-if="!apiReady" class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 print:hidden">
      Endpoint <strong>/alumni</strong> belum aktif di backend; preview cetak memakai template lokal.
    </div>
    <div v-if="errorMessage" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 print:hidden">
      {{ errorMessage }}
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 print:hidden">
      <div class="rounded-xl border border-slate-200 bg-white p-4">
        <p class="text-xs font-medium text-slate-500">Total Alumni</p>
        <p class="mt-1 text-2xl font-bold text-slate-900">{{ totalAlumni }}</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-4">
        <p class="text-xs font-medium text-slate-500">No. Ijazah Terisi</p>
        <p class="mt-1 text-2xl font-bold text-emerald-600">{{ ijazahTerisi }}</p>
      </div>
      <div class="rounded-xl border border-slate-200 bg-white p-4">
        <p class="text-xs font-medium text-slate-500">Belum Ada No. Ijazah</p>
        <p class="mt-1 text-2xl font-bold text-amber-600">{{ belumAdaIjazah }}</p>
      </div>
    </div>

    <div class="rounded-xl border border-slate-200 bg-white p-4 print:hidden">
      <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input v-model="filters.search" type="text" placeholder="Cari Nama / NISN / No. Ijazah" class="rounded-lg border border-slate-300 px-3 py-2 text-sm" @keyup.enter="applyFilter" />
        <input v-model="filters.graduationYear" type="text" placeholder="Tahun Lulus (contoh: 2027)" class="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <select v-model="filters.classId" class="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="">Semua Kelas Asal</option>
          <option v-for="cls in classOptions" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
        </select>
        <div class="flex gap-2">
          <button type="button" class="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white" @click="applyFilter">Filter</button>
          <button type="button" class="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700" @click="resetFilter">Reset</button>
        </div>
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border border-slate-200 bg-white print:hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm">
          <thead class="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th class="px-3 py-3 w-10"><input type="checkbox" :checked="allSelected" @change="toggleSelectAll" /></th>
              <th class="px-4 py-3">NISN</th>
              <th class="px-4 py-3">Nama Siswa</th>
              <th class="px-4 py-3">Kelas Terakhir</th>
              <th class="px-4 py-3">Tahun Lulus</th>
              <th class="px-4 py-3">No. SKL</th>
              <th class="px-4 py-3">No. Ijazah</th>
              <th class="px-4 py-3">Tanggal Lulus</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 bg-white">
            <tr v-if="loading"><td colspan="9" class="px-4 py-8 text-center text-slate-500">Memuat data alumni...</td></tr>
            <tr v-else-if="!alumniList.length"><td colspan="9" class="px-4 py-8 text-center text-slate-500">Belum ada data alumni.</td></tr>
            <tr v-for="item in alumniList" :key="getItemId(item)" class="hover:bg-slate-50">
              <td class="px-3 py-3"><input type="checkbox" :checked="selectedIds.includes(getItemId(item))" @change="toggleSelectItem(item)" /></td>
              <td class="px-4 py-3 font-mono text-slate-700">{{ item.nisn || '-' }}</td>
              <td class="px-4 py-3 font-medium text-slate-900">{{ item.name || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.className || item.class?.name || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.graduationYear || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.sklNumber || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.certificateNumber || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.graduationDate || '-' }}</td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex gap-2">
                  <button type="button" :disabled="!apiReady" class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-700 disabled:opacity-50" @click="openEditModal(item)">Edit Metadata</button>
                  <button type="button" :disabled="printing" class="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white" @click="openPrintPreview(item, 'ijazah')">Cetak Ijazah</button>
                  <button type="button" :disabled="printing" class="rounded-lg bg-slate-700 px-3 py-1.5 text-xs text-white" @click="openPrintPreview(item, 'skl')">SKL</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Edit Metadata -->
    <div v-if="showEditModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 print:hidden">
      <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 class="text-lg font-semibold text-slate-900">Edit Metadata Kelulusan</h2>
        <p class="mt-1 text-sm text-slate-500">{{ selectedAlumni?.name }} ({{ selectedAlumni?.nisn }})</p>
        <form class="mt-4 space-y-3" @submit.prevent="submitEdit">
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Tanggal Lulus</label>
            <input v-model="editForm.graduationDate" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Nomor SKL</label>
            <input v-model="editForm.sklNumber" type="text" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Nomor Ijazah</label>
            <input v-model="editForm.certificateNumber" type="text" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Catatan</label>
            <textarea v-model="editForm.notes" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div class="flex justify-end gap-2 pt-3">
            <button type="button" class="rounded-lg border border-slate-300 px-4 py-2 text-sm" @click="closeEditModal">Batal</button>
            <button type="submit" :disabled="saving" class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white">{{ saving ? 'Menyimpan...' : 'Simpan' }}</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Preview Cetak -->
    <div v-if="showPrintModal && printItems.length" class="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-4 print:static print:overflow-visible print:bg-white print:p-0">
      <div class="mx-auto w-full max-w-4xl rounded-xl bg-white p-6 shadow-2xl print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        <div class="mb-4 flex items-center justify-between border-b pb-3 print:hidden">
          <div>
            <h2 class="text-lg font-semibold text-slate-900">
              Preview {{ printType === 'skl' ? 'Surat Keterangan Lulus (SKL)' : 'Ijazah' }} ({{ printItems.length }} siswa)
            </h2>
          </div>
          <div class="flex gap-2">
            <button type="button" class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white" @click="triggerBrowserPrint">Cetak</button>
            <button type="button" class="rounded-lg border border-slate-300 px-4 py-2 text-sm" @click="closePrintModal">Tutup</button>
          </div>
        </div>

        <div v-if="printFallbackNotice" class="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 print:hidden">
          Menampilkan preview template lokal (endpoint <code>/alumni/:id/print</code> mengembalikan 404).
        </div>

        <div class="space-y-8 print:space-y-0">
          <template v-for="(doc, i) in printItems" :key="i">
            <!-- TEMPLATE SKL SESUAI GAMBAR -->
            <section v-if="printType === 'skl'" class="print-page border border-slate-300 bg-white p-8 text-[12px] leading-snug text-black print:border-0">
              <div class="mx-auto mb-4 w-fit border-2 border-black px-6 py-1.5 text-center font-bold text-red-600">
                KOP HEADER SEKOLAH — {{ doc.schoolName }}
              </div>

              <div class="text-center">
                <div class="inline-block border-b-2 border-black px-2 text-[15px] font-bold">SURAT KETERANGAN LULUS</div>
                <div class="mt-0.5">Nomor: {{ doc.sklNumber }}</div>
              </div>

              <p class="mt-4">
                Kepala <span class="font-semibold text-red-600">{{ doc.schoolName }}</span> selaku Penanggung jawab Ujian sekolah tahun pelajaran {{ doc.academicYear }} berdasarkan:
              </p>
              <ol class="mt-1 list-decimal pl-9 space-y-0.5">
                <li>Ketuntasan dari seluruh program pembelajaran pada kurikulum 2013/ Merdeka</li>
                <li>Kriteria kelulusan dan satuan pendidikan sesuai dengan peraturan perundang-undangan</li>
                <li>Rapat Pleno Dewan Pendidikan tentang Kelulusan pada tanggal <span class="text-red-600">{{ doc.plenoDate }}</span></li>
              </ol>

              <p class="mt-3">Menerangkan bahwa:</p>
              <table class="mt-1 w-full text-[12px]">
                <tbody>
                  <tr><td class="w-56">Nama</td><td class="w-4">:</td><td class="font-semibold">{{ doc.studentName }}</td></tr>
                  <tr><td>Tempat dan tanggal Lahir</td><td>:</td><td>{{ doc.birthPlace }}, {{ doc.birthDate }}</td></tr>
                  <tr><td>Nama Orang Tua/Wali</td><td>:</td><td>{{ doc.parentName }}</td></tr>
                  <tr><td>Nomor Induk Siswa</td><td>:</td><td>{{ doc.nis }}</td></tr>
                  <tr><td>Nomor Induk Siswa Nasional</td><td>:</td><td>{{ doc.nisn }}</td></tr>
                  <tr><td>Peminatan/Jurusan</td><td>:</td><td>{{ doc.major }}</td></tr>
                  <tr><td>Dinyatakan</td><td>:</td><td class="font-bold">LULUS</td></tr>
                </tbody>
              </table>

              <p class="mt-3">Dengan nilai sebagai berikut:</p>
              <table class="mt-1 w-full border-collapse border border-black text-[11px]">
                <thead>
                  <tr>
                    <th class="border border-black px-2 py-1 w-12">No</th>
                    <th class="border border-black px-2 py-1 text-left">Mata Pelajaran</th>
                    <th class="border border-black px-2 py-1 w-24">Nilai</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(s, idx) in doc.subjects" :key="idx">
                    <td class="border border-black px-2 py-0.5 text-center">{{ idx + 1 }}.</td>
                    <td class="border border-black px-2 py-0.5">{{ s.name }}</td>
                    <td class="border border-black px-2 py-0.5 text-center">{{ s.score }}</td>
                  </tr>
                  <tr>
                    <td colspan="2" class="border border-black px-2 py-1 text-right font-semibold">Rata-Rata</td>
                    <td class="border border-black px-2 py-1 text-center font-semibold">{{ doc.averageScore }}</td>
                  </tr>
                </tbody>
              </table>

              <div class="relative mt-6 flex justify-end">
                <div class="relative w-64 text-left">
                  <div class="text-red-600">{{ doc.place }}, {{ doc.date }}</div>
                  <div class="text-red-600">Kepala Sekolah</div>
                  <div class="my-2 ml-2 inline-flex h-24 w-36 items-center justify-center border-2 border-black text-center text-[11px] font-bold text-red-600">
                    CAP SEKOLAH
                  </div>
                  <div class="mt-2 font-semibold text-red-600">{{ doc.principalName }}</div>
                  <div>NIP. {{ doc.principalNip }}</div>
                </div>
              </div>
            </section>

            <!-- TEMPLATE IJAZAH SESUAI GAMBAR -->
            <section v-else class="print-page relative overflow-hidden border border-slate-300 bg-white p-10 text-[12px] text-black print:border-0">
              <div class="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
                <div class="flex h-72 w-72 items-center justify-center rounded-full border-8 border-slate-600 text-center text-lg font-bold tracking-widest text-slate-700">
                  TUT WURI HANDAYANI
                </div>
              </div>

              <div class="relative z-10">
                <div class="text-right text-[11px]">No. Ijazah: {{ doc.certificateNumber || '..........................' }}</div>

                <div class="mt-2 flex items-start justify-between">
                  <div class="w-24 text-[9px] leading-tight text-slate-700">KEMENDIKBUDRISTEK</div>
                  <div class="flex h-16 w-16 items-center justify-center rounded-full border border-slate-500 text-[10px] font-bold">GARUDA</div>
                  <div class="w-24" />
                </div>

                <div class="mt-3 text-center">
                  <div class="text-[11px] font-semibold uppercase">NOMENKLATUR KEMENTERIAN YANG MENYELENGGARAKAN URUSAN PEMERINTAHAN DI BIDANG PENDIDIKAN</div>
                  <div class="mt-3 text-[18px] font-bold tracking-wider">IJAZAH</div>
                  <div class="mt-2 border-b border-dotted border-black mx-auto w-72" />
                  <div class="mt-1 text-[11px]">TAHUN AJARAN {{ doc.academicYear }}</div>
                </div>

                <div class="mt-5 pl-14 space-y-1">
                  <div>Program Keahlian : {{ doc.programKeahlian }}</div>
                  <div>Kompetensi Keahlian : {{ doc.kompetensiKeahlian }}</div>
                </div>

                <div class="mt-5 text-center">Dengan ini menyatakan bahwa:</div>
                <div class="mx-auto mt-4 border-b border-dotted border-black w-80 text-center font-bold">{{ doc.studentName }}</div>

                <div class="mt-4 pl-14 space-y-1">
                  <div>tempat, tanggal lahir : {{ doc.birthPlace }}, {{ doc.birthDate }}</div>
                  <div>Nomor Induk Siswa Nasional : {{ doc.nisn }}</div>
                </div>

                <div class="mt-5 text-center text-[18px] font-bold tracking-[0.35em]">L U L U S</div>
                <div class="mt-2 text-center">dari,</div>

                <div class="mt-3 pl-14 space-y-1">
                  <div>satuan pendidikan : {{ doc.schoolName }}</div>
                  <div>Nomor Pokok Sekolah Nasional : {{ doc.npsn }}</div>
                </div>

                <p class="mt-5 pl-14 leading-relaxed">
                  berdasarkan Keputusan Kepala {{ doc.schoolName }} Nomor {{ doc.skDecisionNumber }} tanggal {{ doc.skDecisionDate }} setelah memenuhi seluruh kriteria sesuai dengan peraturan perundang-undangan.
                </p>

                <div class="mt-10 flex items-end justify-between px-14">
                  <div class="flex h-32 w-24 items-center justify-center border border-dashed border-black text-center text-[10px]">
                    pasfoto<br />3x4 cm<br />hitam putih<br />atau<br />berwarna
                  </div>
                  <div class="w-56 text-left">
                    <div>Kepala,</div>
                    <div class="mt-16 border-b border-dotted border-black font-semibold">{{ doc.principalName }}</div>
                    <div class="mt-2">NIP {{ doc.principalNip }}</div>
                  </div>
                </div>
              </div>
            </section>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@media print {
  .print-page {
    break-after: page;
    page-break-after: always;
  }
  .print-page:last-child {
    break-after: auto;
    page-break-after: auto;
  }
}
</style>