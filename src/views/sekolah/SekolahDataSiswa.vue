<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Header + Operational Actions -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Manajemen Data Siswa</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola data induk {{ totalStudentsFormatted }} siswa aktif, kenaikan kelas, mutasi, serta impor/ekspor CSV.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <router-link
          :to="tenantPath('/sekolah/impor-excel')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors"
        >
          <FileSpreadsheet aria-hidden="true" class="w-4 h-4 text-primary" />
          <span>Impor Excel (.xlsx)</span>
        </router-link>
        <button
          type="button"
          @click="activeModal = 'promote'"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <ArrowUpCircle aria-hidden="true" class="w-4 h-4" />
          <span>Naik Kelas</span>
        </button>
        <button
          type="button"
          @click="activeModal = 'transfer'"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <ArrowRightLeft aria-hidden="true" class="w-4 h-4" />
          <span>Mutasi</span>
        </button>
        <router-link
          :to="tenantPath('/sekolah/siswa/tambah')"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md transition-colors"
        >
          <Plus aria-hidden="true" class="w-4 h-4" />
          <span>Tambah Siswa</span>
        </router-link>
      </div>
    </div>

    <!-- Search & Filters -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
      <div class="relative">
        <Search aria-hidden="true" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          v-model.trim="searchQuery"
          type="text"
          placeholder="Cari nama, NIS, atau NISN..."
          class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
        >
      </div>
      <select v-model="classFilter" aria-label="Filter Kelas" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Kelas (42 Rombel)</option>
        <option value="X IPA 1">X IPA 1</option>
        <option value="X IPA 2">X IPA 2</option>
        <option value="XI IPA 2">XI IPA 2</option>
        <option value="XII IPS 1">XII IPS 1</option>
      </select>
      <select v-model="statusFilter" aria-label="Filter Status" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Status</option>
        <option value="Aktif">Aktif</option>
        <option value="Data Kurang">Data Kurang</option>
        <option value="Mutasi Keluar">Mutasi Keluar</option>
        <option value="Lulus">Lulus</option>
      </select>
      <select v-model="cohortFilter" aria-label="Filter Angkatan" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Angkatan 2024 – 2026</option>
        <option value="2026">2026 (Kelas X)</option>
        <option value="2025">2025 (Kelas XI)</option>
        <option value="2024">2024 (Kelas XII)</option>
      </select>
    </div>

    <!-- Data Table -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Siswa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NIS / NISN</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Murid</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="student in filteredStudents" :key="student.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <span :class="avatarClass(student.variant)" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                    {{ student.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-text-primary">{{ student.name }}</p>
                    <p class="text-text-secondary">{{ student.gender }} • {{ student.city }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ student.nis }} / {{ student.nisn }}</td>
              <td class="px-4 py-3">{{ student.kelas }}</td>
              <td class="px-4 py-3">{{ student.guardian }}</td>
              <td class="px-4 py-3">
                <span :class="statusClass(student.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                  {{ student.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                <button
                  type="button"
                  @click="openDetail(student)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Detail
                </button>
                <button
                  type="button"
                  @click="openEdit(student)"
                  class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </td>
            </tr>

            <tr v-if="filteredStudents.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada data siswa yang sesuai dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span class="font-body text-body-sm text-text-secondary">
          Menampilkan 1–{{ filteredStudents.length }} dari {{ totalStudentsFormatted }} siswa
        </span>
        <div class="flex items-center gap-1">
          <button
            type="button"
            :disabled="currentPage <= 1"
            @click="currentPage--"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary disabled:opacity-40 cursor-pointer"
          >
            Sebelumnya
          </button>
          <button
            v-for="page in [1, 2, 3]"
            :key="page"
            type="button"
            @click="currentPage = page"
            :class="currentPage === page ? 'bg-primary text-on-primary' : 'border border-border text-text-primary'"
            class="px-3 py-1 rounded-md text-label-sm cursor-pointer"
          >
            {{ page }}
          </button>
          <button
            type="button"
            @click="currentPage++"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </article>

    <!-- MODAL: STUDENT DETAIL -->
    <div
      v-if="activeModal === 'detail' && selectedStudent"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-2xl w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-start justify-between border-b border-border pb-3">
          <div class="flex items-center gap-3">
            <span class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-title-md">
              {{ selectedStudent.initials }}
            </span>
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">{{ selectedStudent.name }}</h2>
              <p class="font-body text-body-sm text-text-secondary">
                NIS {{ selectedStudent.nis }} • NISN {{ selectedStudent.nisn }} • Kelas {{ selectedStudent.kelas }}
              </p>
            </div>
          </div>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-sm">
          <div><dt class="text-text-secondary">Tempat, Tgl Lahir</dt><dd class="font-medium text-text-primary">{{ selectedStudent.birth }}</dd></div>
          <div><dt class="text-text-secondary">Wali Kelas</dt><dd class="font-medium text-text-primary">{{ selectedStudent.homeroom }}</dd></div>
          <div><dt class="text-text-secondary">Nama Wali Murid</dt><dd class="font-medium text-text-primary">{{ selectedStudent.guardianContact }}</dd></div>
          <div><dt class="text-text-secondary">Kehadiran Semester Ini</dt><dd class="font-medium text-success">{{ selectedStudent.attendance }}</dd></div>
        </dl>
        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Tutup</button>
          <button type="button" @click="openEdit(selectedStudent)" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Edit Siswa
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: ADD / EDIT STUDENT -->
    <div
      v-if="activeModal === 'form'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-xl w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Form Data Siswa</h2>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap *</label>
            <input v-model="editForm.name" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">NISN *</label>
            <input v-model="editForm.nisn" type="text" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jenis Kelamin</label>
            <select v-model="editForm.gender" class="w-full rounded-md border-border text-body-sm">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Status</label>
            <select v-model="editForm.status" class="w-full rounded-md border-border text-body-sm">
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="saveStudent" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Simpan Data
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: PROMOTE -->
    <div
      v-if="activeModal === 'promote'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Kenaikan Kelas Massal</h2>
        <p class="font-body text-body-sm text-text-secondary">Pindahkan rombel siswa dari tahun ajaran sebelumnya ke tingkat berikutnya.</p>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Asal</label>
            <select v-model="promoteForm.source" class="w-full rounded-md border-border text-body-sm">
              <option>X IPA 1 (36 Siswa)</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label>
            <select v-model="promoteForm.target" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 1</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="finishAction(`36 siswa berhasil dinaikkan ke ${promoteForm.target}`)" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Proses Kenaikan
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: TRANSFER -->
    <div
      v-if="activeModal === 'transfer'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Mutasi Siswa</h2>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pilih Siswa</label>
            <input type="text" placeholder="Ketik nama atau NIS..." class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jenis Mutasi</label>
            <select class="w-full rounded-md border-border text-body-sm">
              <option>Mutasi Keluar (Pindah Sekolah)</option>
              <option>Pindah Rombel Internal</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="finishAction('Status mutasi siswa diperbarui')" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Simpan Mutasi
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: CSV -->
    <div
      v-if="activeModal === 'csv'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Impor &amp; Ekspor Data Siswa (CSV)</h2>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <p class="font-body text-body-sm text-text-secondary">
          Unggah template CSV/Excel Dapodik untuk impor massal. Pastikan kolom <strong class="text-text-primary">NISN</strong> &amp; <strong class="text-text-primary">Tanggal Lahir (DDMMYYYY)</strong> terisi agar dapat langsung dibuatkan akun massal.
        </p>
        <div class="p-4 rounded-xl border-2 border-dashed border-border text-center font-body text-body-sm text-text-secondary">
          Seret berkas .csv / .xlsx ke sini atau klik untuk memilih
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <router-link :to="tenantPath('/sekolah/kelola-akun')" class="font-label text-label-sm text-primary hover:underline">
            Buka Kelola Akun Massal →
          </router-link>
          <div class="flex items-center gap-2">
            <button type="button" @click="finishAction('Mengunduh data_siswa_2026.csv')" class="px-3 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer">
              Ekspor CSV
            </button>
            <button type="button" @click="finishAction('Impor CSV selesai: 42 siswa ditambahkan (siap buat akun massal)')" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">
              Mulai Impor
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { FileSpreadsheet, ArrowUpCircle, ArrowRightLeft, Plus, Search, X, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { getSiswaList, updateSiswa } from '../../services/api/siswa'

const totalStudentsFormatted = ref('1.428')
const currentPage = ref(1)
const pageSize = ref(10)
const activeModal = ref(null)
const selectedStudent = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const searchQuery = ref('')
const statusFilter = ref('ALL')

const students = ref([])

const editForm = ref({
  id: null,
  name: '',
  nisn: '',
  gender: 'L',
  status: 'active',
  tanggal_lahir: '',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const loadStudents = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const params = {
      page: currentPage.value,
      limit: pageSize.value,
    }
    if (searchQuery.value) params.search = searchQuery.value
    if (statusFilter.value !== 'ALL') params.status = statusFilter.value

    const res = await getSiswaList(params)
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    students.value = list.map(s => ({
      id: s.id,
      name: s.name || s.nama || 'Tanpa Nama',
      nisn: s.nisn || '-',
      nis: s.nis || '—',
      gender: s.gender === 'L' ? 'Laki-laki' : (s.gender === 'P' ? 'Perempuan' : (s.gender || 'L')),
      status: s.status === 'active' ? 'Aktif' : (s.status === 'inactive' ? 'Tidak Aktif' : (s.status || 'Aktif')),
      kelas: s.kelas?.name || s.kelasName || 'Belum Ditugaskan',
      birth: s.tanggal_lahir || '—',
      initials: (s.name || s.nama || 'S').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      variant: 'primary',
      raw: s,
    }))
    if (res?.meta?.total) {
      totalStudentsFormatted.value = String(res.meta.total)
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data siswa.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStudents()
})

watch([searchQuery, statusFilter], () => {
  currentPage.value = 1
  loadStudents()
})

watch(currentPage, () => {
  loadStudents()
})

const filteredStudents = computed(() => students.value)

const avatarClass = (variant) => 'bg-primary/10 text-primary'
const statusClass = (status) => status === 'Aktif' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle'

const openDetail = (student) => {
  selectedStudent.value = student
  activeModal.value = 'detail'
}

const openEdit = (student) => {
  selectedStudent.value = student
  editForm.value = {
    id: student.id,
    name: student.name,
    nisn: student.nisn,
    gender: student.raw?.gender || 'L',
    status: student.raw?.status || 'active',
    tanggal_lahir: student.raw?.tanggal_lahir || '',
  }
  activeModal.value = 'form'
}

const closeModal = () => {
  activeModal.value = null
  selectedStudent.value = null
}

async function saveStudent() {
  if (!editForm.value.id) return
  try {
    await updateSiswa(editForm.value.id, {
      name: editForm.value.name,
      nisn: editForm.value.nisn,
      gender: editForm.value.gender,
      status: editForm.value.status,
      tanggal_lahir: editForm.value.tanggal_lahir || undefined,
    })
    showToast('Data siswa berhasil diperbarui.')
    closeModal()
    loadStudents()
  } catch (err) {
    showToast(err?.message || 'Gagal memperbarui siswa.')
  }
}

const finishAction = (msg) => {
  showToast(msg)
  closeModal()
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>