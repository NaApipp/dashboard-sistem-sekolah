<template>
  <div class="space-y-gutter-lg">
    <!-- Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Manajemen Data Siswa</h2>
        <p class="text-body-sm text-text-secondary mt-1">Kelola data induk siswa, status keaktifan, dan penempatan rombongan belajar.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Tambah Siswa Baru
        </button>
      </div>
    </div>

    <!-- Filter & Search Bar -->
    <div class="bg-surface border border-border rounded-lg p-gutter-md flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md shadow-sm">
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm flex-1">
        <div class="relative flex-1 max-w-md">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari berdasarkan Nama atau NISN..."
            class="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-body-md text-text-primary focus:outline-none focus:border-primary"
            @input="fetchData"
          >
        </div>
        <select v-model="statusFilter" class="bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" @change="fetchData">
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Cuti">Cuti</option>
          <option value="Lulus">Lulus</option>
        </select>
      </div>
      <div class="text-body-sm text-text-secondary">
        Total Siswa: <span class="font-mono font-medium text-text-primary">{{ totalItems }}</span>
      </div>
    </div>

    <!-- State 1: Memuat (Loading) -->
    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat data siswa...
    </div>

    <!-- State 3: Galat (Error) -->
    <div v-else-if="errorMessage" class="bg-error/10 border border-error/20 rounded-lg p-6 text-center text-error space-y-3">
      <p>{{ errorMessage }}</p>
      <button @click="fetchData" class="px-4 py-2 bg-error text-on-error rounded-md text-label-md font-label">Coba Lagi</button>
    </div>

    <!-- State 2: Kosong (Empty) -->
    <div v-else-if="siswaList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <Users class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada siswa ditemukan</p>
      <p class="text-body-sm">Coba ubah kata kunci pencarian atau filter status.</p>
    </div>

    <!-- State 4: Terisi (Filled) & Tabel Utama -->
    <div v-else class="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-border">
          <thead class="bg-surface-subtle">
            <tr>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Nama Lengkap / NISN</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Kelas</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Jenis Kelamin</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Wali / Orang Tua</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Status</th>
              <th scope="col" class="px-6 py-3 text-right font-label text-label-sm text-text-secondary uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-surface">
            <tr v-for="siswa in siswaList" :key="siswa.id || siswa._id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-sm">
                    {{ (siswa.nama || siswa.name || 'S').charAt(0) }}
                  </div>
                  <div>
                    <div class="text-body-md font-medium text-text-primary">{{ siswa.nama || siswa.name || '-' }}</div>
                    <div class="text-mono-sm text-text-secondary font-mono">{{ siswa.nisn || siswa.nis || '-' }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-primary font-medium">{{ siswa.kelas || siswa.className || '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ (siswa.jenisKelamin || siswa.gender) === 'L' ? 'Laki-laki' : 'Perempuan' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ siswa.wali || siswa.guardian || '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="{
                  'bg-success-soft text-on-success-soft': (siswa.status || 'Aktif') === 'Aktif' || siswa.status === 'active',
                  'bg-warning-soft text-on-warning-soft': siswa.status === 'Cuti',
                  'bg-surface-subtle text-text-secondary': siswa.status === 'Lulus' || siswa.status === 'inactive'
                }" class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm">
                  {{ siswa.status || 'Aktif' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
                <button @click="openModal('edit', siswa)" class="text-primary hover:underline mr-3">Edit</button>
                <button @click="confirmDelete(siswa)" class="text-error hover:underline">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div class="px-6 py-4 bg-surface border-t border-border flex items-center justify-between">
        <div class="text-body-sm text-text-secondary">
          Menampilkan <span class="font-medium text-text-primary">{{ siswaList.length }}</span> dari <span class="font-medium text-text-primary">{{ totalItems }}</span> data siswa
        </div>
        <div class="flex items-center gap-2">
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Sebelumnya</button>
          <button class="px-3 py-1.5 bg-primary text-on-primary rounded-md text-body-sm font-medium">1</button>
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Berikutnya</button>
        </div>
      </div>
    </div>

    <!-- Modal Tambah / Edit Siswa -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-lg w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">{{ modalMode === 'tambah' ? 'Tambah Siswa Baru' : 'Edit Data Siswa' }}</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="saveSiswa" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Nama Lengkap</label>
            <input v-model="form.nama" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nama lengkap siswa">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">NISN</label>
              <input v-model="form.nisn" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nomor NISN">
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Kelas / Rombel</label>
              <input v-model="form.kelas" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: XII IPA 1">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Jenis Kelamin</label>
              <select v-model="form.jenisKelamin" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Status</label>
              <select v-model="form.status" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
                <option value="Lulus">Lulus</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Wali / Orang Tua</label>
            <input v-model="form.wali" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nama orang tua/wali">
          </div>
          <div class="flex justify-end gap-3 pt-4 border-t border-border">
            <button type="button" @click="modalOpen = false" class="px-4 py-2 border border-border rounded-md text-label-md font-label text-text-secondary hover:bg-surface-subtle">Batal</button>
            <button type="submit" class="px-4 py-2 bg-primary text-on-primary rounded-md text-label-md font-label hover:bg-primary/90">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { Plus, Search, Users, X } from 'lucide-vue-next'
import { getSiswaList } from '../../services/api/siswa'

const siswaList = ref([])
const totalItems = ref(0)
const loading = ref(true)
const errorMessage = ref('')
const searchQuery = ref('')
const statusFilter = ref('Semua')

const modalOpen = ref(false)
const modalMode = ref('tambah')
const form = reactive({ id: null, nama: '', nisn: '', kelas: '', jenisKelamin: 'L', status: 'Aktif', wali: '' })

async function fetchData() {
  loading.value = true
  errorMessage.value = ''
  try {
    let st = statusFilter.value
    if (st === 'Aktif') st = 'active'
    else if (st === 'Nonaktif' || st === 'Tidak Aktif') st = 'inactive'
    const res = await getSiswaList({ search: searchQuery.value, status: st })
    siswaList.value = Array.isArray(res) ? res : (res.data || res.items || [])
    totalItems.value = res.meta?.total ?? res.total ?? siswaList.value.length
  } catch (err) {
    errorMessage.value = 'Gagal memuat data siswa dari server.'
  } finally {
    loading.value = false
  }
}

function openModal(mode, siswa = null) {
  modalMode.value = mode
  if (mode === 'edit' && siswa) {
    form.id = siswa.id
    form.nama = siswa.nama
    form.nisn = siswa.nisn
    form.kelas = siswa.kelas
    form.jenisKelamin = siswa.jenisKelamin
    form.status = siswa.status
    form.wali = siswa.wali
  } else {
    form.id = null
    form.nama = ''
    form.nisn = ''
    form.kelas = ''
    form.jenisKelamin = 'L'
    form.status = 'Aktif'
    form.wali = ''
  }
  modalOpen.value = true
}

function saveSiswa() {
  if (modalMode.value === 'tambah') {
    siswaList.value.unshift({ ...form, id: Date.now() })
    totalItems.value++
  } else {
    const index = siswaList.value.findIndex(s => s.id === form.id)
    if (index !== -1) {
      siswaList.value[index] = { ...form }
    }
  }
  modalOpen.value = false
}

function confirmDelete(siswa) {
  if (confirm(`Apakah Anda yakin ingin menghapus siswa ${siswa.nama}?`)) {
    siswaList.value = siswaList.value.filter(s => s.id !== siswa.id)
    totalItems.value--
  }
}

onMounted(() => {
  fetchData()
})
</script>
