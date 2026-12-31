<script setup>
import { ref, computed, onMounted } from 'vue'
import { getAlumniList, updateAlumniMetadata, printAlumniCertificate } from '../../services/api/alumni'
import { getKelasList } from '../../services/api/kelas'

const loading = ref(false)
const saving = ref(false)
const printing = ref(false)
const apiReady = ref(true)
const errorMessage = ref('')

const alumniList = ref([])
const classOptions = ref([])
const meta = ref({ page: 1, limit: 20, total: 0 })

const filters = ref({
  search: '',
  graduationYear: '',
  classId: '',
  page: 1,
  limit: 20,
})

const showEditModal = ref(false)
const selectedAlumni = ref(null)
const editForm = ref({
  graduationDate: '',
  sklNumber: '',
  certificateNumber: '',
  notes: '',
})

const showPrintModal = ref(false)
const printData = ref(null)
const printType = ref('ijazah')

const totalAlumni = computed(() => meta.value.total || alumniList.value.length)
const ijazahTerisi = computed(() =>
  alumniList.value.filter((item) => Boolean(item.certificateNumber)).length
)
const belumAdaIjazah = computed(() =>
  alumniList.value.filter((item) => !item.certificateNumber).length
)

const extractClasses = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  return []
}

async function loadClasses() {
  try {
    const res = await getKelasList({ page: 1, limit: 200 })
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
    apiReady.value = res.apiReady
    alumniList.value = res.data
    meta.value = res.meta
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data alumni.'
  } finally {
    loading.value = false
  }
}

function applyFilter() {
  filters.value.page = 1
  loadAlumni()
}

function resetFilter() {
  filters.value = {
    search: '',
    graduationYear: '',
    classId: '',
    page: 1,
    limit: 20,
  }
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
    errorMessage.value = err?.message || 'Gagal menyimpan metadata kelulusan.'
  } finally {
    saving.value = false
  }
}

async function openPrintPreview(item, type = 'ijazah') {
  if (!apiReady.value) return
  printing.value = true
  printType.value = type
  errorMessage.value = ''
  try {
    const studentId = item.studentId || item.id
    const res = await printAlumniCertificate(studentId, { type })
    printData.value = res?.data ?? res
    showPrintModal.value = true
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal mengambil data cetak.'
  } finally {
    printing.value = false
  }
}

function closePrintModal() {
  showPrintModal.value = false
  printData.value = null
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
    <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Alumni & Arsip Kelulusan</h1>
        <p class="text-sm text-slate-500">
          Kelola arsip lulusan per angkatan, nomor SKL/Ijazah, dan cetak dokumen kelulusan.
        </p>
      </div>
    </div>

    <div
      v-if="!apiReady"
      class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
    >
      Menunggu endpoint <strong>/alumni</strong> dari tim Backend. Fitur simpan nomor ijazah dan cetak dokumen dikunci sementara.
    </div>

    <div
      v-if="errorMessage"
      class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {{ errorMessage }}
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

    <div class="rounded-xl border border-slate-200 bg-white p-4">
      <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          v-model="filters.search"
          type="text"
          placeholder="Cari Nama / NISN / No. Ijazah"
          class="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          @keyup.enter="applyFilter"
        />
        <input
          v-model="filters.graduationYear"
          type="text"
          placeholder="Tahun Lulus (contoh: 2027)"
          class="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        <select
          v-model="filters.classId"
          class="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        >
          <option value="">Semua Kelas Asal</option>
          <option v-for="cls in classOptions" :key="cls.id" :value="cls.id">
            {{ cls.name }}
          </option>
        </select>
        <div class="flex gap-2">
          <button
            type="button"
            class="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            @click="applyFilter"
          >
            Filter
          </button>
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            @click="resetFilter"
          >
            Reset
          </button>
        </div>
      </div>
    </div>

    <div class="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm">
          <thead class="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-600">
            <tr>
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
            <tr v-if="loading">
              <td colspan="8" class="px-4 py-8 text-center text-slate-500">
                Memuat data alumni...
              </td>
            </tr>
            <tr v-else-if="alumniList.length === 0">
              <td colspan="8" class="px-4 py-8 text-center text-slate-500">
                {{ apiReady ? 'Belum ada data alumni.' : 'Data belum tersedia (menunggu endpoint BE).' }}
              </td>
            </tr>
            <tr v-for="item in alumniList" :key="item.studentId || item.id" class="hover:bg-slate-50">
              <td class="px-4 py-3 font-mono text-slate-700">{{ item.nisn || '-' }}</td>
              <td class="px-4 py-3 font-medium text-slate-900">{{ item.name || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.className || item.class?.name || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.graduationYear || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.sklNumber || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.certificateNumber || '-' }}</td>
              <td class="px-4 py-3 text-slate-600">{{ item.graduationDate || '-' }}</td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex gap-2">
                  <button
                    type="button"
                    :disabled="!apiReady"
                    class="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    @click="openEditModal(item)"
                  >
                    Edit Metadata
                  </button>
                  <button
                    type="button"
                    :disabled="!apiReady || printing"
                    class="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    @click="openPrintPreview(item, 'ijazah')"
                  >
                    Cetak Ijazah
                  </button>
                  <button
                    type="button"
                    :disabled="!apiReady || printing"
                    class="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                    @click="openPrintPreview(item, 'skl')"
                  >
                    SKL
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div
      v-if="showEditModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <h2 class="text-lg font-semibold text-slate-900">Edit Metadata Kelulusan</h2>
        <p class="mt-1 text-sm text-slate-500">
          {{ selectedAlumni?.name }} ({{ selectedAlumni?.nisn }})
        </p>

        <form class="mt-4 space-y-3" @submit.prevent="submitEdit">
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Tanggal Lulus</label>
            <input
              v-model="editForm.graduationDate"
              type="date"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Nomor SKL</label>
            <input
              v-model="editForm.sklNumber"
              type="text"
              placeholder="Contoh: SKL/2027/001"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Nomor Ijazah</label>
            <input
              v-model="editForm.certificateNumber"
              type="text"
              placeholder="Contoh: DN-01/MA/000123"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-slate-700">Catatan</label>
            <textarea
              v-model="editForm.notes"
              rows="2"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div class="flex justify-end gap-2 pt-3">
            <button
              type="button"
              class="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700"
              @click="closeEditModal"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {{ saving ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div
      v-if="showPrintModal && printData"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div class="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
        <div class="mb-4 flex items-center justify-between print:hidden">
          <h2 class="text-lg font-semibold text-slate-900">
            Preview {{ printType === 'skl' ? 'SKL' : 'Ijazah' }}
          </h2>
          <div class="flex gap-2">
            <button
              type="button"
              class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              @click="triggerBrowserPrint"
            >
              Cetak
            </button>
            <button
              type="button"
              class="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700"
              @click="closePrintModal"
            >
              Tutup
            </button>
          </div>
        </div>

        <div class="space-y-4 rounded-lg border border-slate-300 p-6 text-sm text-slate-800">
          <div class="border-b border-slate-300 pb-3 text-center">
            <h3 class="text-lg font-bold uppercase">{{ printData.school?.name || 'NAMA SEKOLAH' }}</h3>
            <p class="font-semibold uppercase">
              {{ printType === 'skl' ? 'Surat Keterangan Lulus (SKL)' : 'Ijazah' }}
            </p>
            <p class="text-xs text-slate-600">
              Nomor: {{ printType === 'skl' ? (printData.sklNumber || '-') : (printData.certificateNumber || '-') }}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-y-2">
            <span class="text-slate-600">Nama Lengkap</span>
            <span class="font-medium">{{ printData.student?.name || '-' }}</span>
            <span class="text-slate-600">NISN</span>
            <span class="font-medium">{{ printData.student?.nisn || '-' }}</span>
            <span class="text-slate-600">Tempat, Tanggal Lahir</span>
            <span class="font-medium">
              {{ printData.student?.birthPlace || '-' }}, {{ printData.student?.tanggal_lahir || '-' }}
            </span>
            <span class="text-slate-600">Tahun Lulus</span>
            <span class="font-medium">{{ printData.graduationYear || '-' }}</span>
            <span class="text-slate-600">Tanggal Kelulusan</span>
            <span class="font-medium">{{ printData.graduationDate || '-' }}</span>
          </div>

          <div class="pt-8 text-right">
            <p>
              {{ printData.administration?.endorsementPlace || '-' }},
              {{ printData.administration?.endorsementDate || '-' }}
            </p>
            <p class="mt-1">{{ printData.administration?.principalTitle || 'Kepala Sekolah' }}</p>
            <p class="mt-12 font-semibold underline">
              {{ printData.administration?.principalName || '-' }}
            </p>
            <p class="text-xs text-slate-600">
              NIP. {{ printData.administration?.principalNip || '-' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>