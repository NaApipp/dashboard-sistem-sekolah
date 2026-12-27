<template>
  <div class="space-y-gutter-lg">
    <!-- Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Manajemen Guru & Staf</h2>
        <p class="text-body-sm text-text-secondary mt-1">Kelola data kepegawaian, bidang studi pengampu, dan status keaktifan guru.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Tambah Guru / Staf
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
            placeholder="Cari berdasarkan Nama atau NIP..."
            class="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-body-md text-text-primary focus:outline-none focus:border-primary"
            @input="fetchData"
          >
        </div>
        <select v-if="false" v-model="statusFilter" class="bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" @change="fetchData">
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Cuti">Cuti</option>
          <option value="Purna Tugas">Purna Tugas</option>
        </select>
      </div>
      <div class="text-body-sm text-text-secondary">
        Total Guru & Staf: <span class="font-mono font-medium text-text-primary">{{ totalItems }}</span>
      </div>
    </div>

    <!-- State 1: Memuat (Loading) -->
    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat data guru dan staf...
    </div>

    <!-- State 3: Galat (Error) -->
    <div v-else-if="errorMessage" class="bg-error/10 border border-error/20 rounded-lg p-6 text-center text-error space-y-3">
      <p>{{ errorMessage }}</p>
      <button @click="fetchData" class="px-4 py-2 bg-error text-on-error rounded-md text-label-md font-label">Coba Lagi</button>
    </div>

    <!-- State 2: Kosong (Empty) -->
    <div v-else-if="guruList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <GraduationCap class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada guru ditemukan</p>
      <p class="text-body-sm">Coba ubah kata kunci pencarian atau filter status.</p>
    </div>

    <!-- State 4: Terisi (Filled) & Tabel Utama -->
    <div v-else class="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-border">
          <thead class="bg-surface-subtle">
            <tr>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Nama Lengkap / NIP</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Bidang Studi</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Jabatan</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Jenis Kelamin</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Status</th>
              <th scope="col" class="px-6 py-3 text-right font-label text-label-sm text-text-secondary uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-surface">
            <tr v-for="guru in guruList" :key="guru.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-sm">
                    {{ guru.nama.charAt(0) }}
                  </div>
                  <div>
                    <div class="text-body-md font-medium text-text-primary">{{ guru.nama }}</div>
                    <div class="text-mono-sm text-text-secondary font-mono">{{ guru.nip }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-primary font-medium">{{ guru.mapel }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ guru.jabatan }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ guru.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan' }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="{
                  'bg-success-soft text-on-success-soft': guru.status === 'Aktif',
                  'bg-warning-soft text-on-warning-soft': guru.status === 'Cuti',
                  'bg-surface-subtle text-text-secondary': guru.status === 'Purna Tugas'
                }" class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm">
                  {{ guru.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
                <button @click="openModal('edit', guru)" class="text-primary hover:underline mr-3">Edit</button>
                <button @click="confirmDelete(guru)" class="text-error hover:underline">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div class="px-6 py-4 bg-surface border-t border-border flex items-center justify-between">
        <div class="text-body-sm text-text-secondary">
          Menampilkan <span class="font-medium text-text-primary">{{ guruList.length }}</span> dari <span class="font-medium text-text-primary">{{ totalItems }}</span> data guru
        </div>
        <div class="flex items-center gap-2">
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Sebelumnya</button>
          <button class="px-3 py-1.5 bg-primary text-on-primary rounded-md text-body-sm font-medium">1</button>
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Berikutnya</button>
        </div>
      </div>
    </div>

    <!-- Modal Tambah / Edit Guru -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-lg w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">{{ modalMode === 'tambah' ? 'Tambah Guru & Staf Baru' : 'Edit Data Guru' }}</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="saveGuru" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Nama Lengkap & Gelar</label>
            <input v-model="form.nama" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: Drs. Budi Santoso, M.Pd">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">NIP</label>
              <input v-model="form.nip" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nomor NIP">
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Bidang Studi</label>
              <input v-model="form.mapel" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: Matematika Wajib">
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
              <label class="block text-label-sm text-text-primary mb-1">Status Keaktifan</label>
              <select v-model="form.status" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
                <option value="Aktif">Aktif</option>
                <option value="Cuti">Cuti</option>
                <option value="Purna Tugas">Purna Tugas</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Jabatan Fungsional</label>
            <input v-model="form.jabatan" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: Guru Madya">
          </div>
          <div class="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <button type="button" @click="modalOpen = false" class="px-4 py-2 border border-border rounded-md text-label-md font-label text-text-secondary hover:bg-surface-subtle">Batal</button>
            <button type="submit" class="px-4 py-2 bg-primary text-on-primary rounded-md text-label-md font-label hover:bg-primary/90">Simpan</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Plus, Search, GraduationCap, X } from 'lucide-vue-next'
import { getGuruList } from './../../services/api/guru'

export default {
  name: 'SekolahGuruStaf',
  components: {
    Plus,
    Search,
    GraduationCap,
    X
  },
  setup() {
    const loading = ref(true)
    const errorMessage = ref('')
    const searchQuery = ref('')
    const statusFilter = ref('Semua')
    const guruList = ref([])
    const totalItems = ref(0)

    const modalOpen = ref(false)
    const modalMode = ref('tambah')
    const form = ref({ id: null, nama: '', nip: '', mapel: '', status: 'Aktif', jenisKelamin: 'L', jabatan: 'Guru Pertama' })

    const fetchData = async () => {
      loading.value = true
      errorMessage.value = ''
      try {
        const res = await getGuruList({ search: searchQuery.value })
        guruList.value = res.data || res.items || res || []
        totalItems.value = res.meta?.total ?? res.total ?? guruList.value.length
      } catch (err) {
        errorMessage.value = 'Gagal memuat data guru dari server.'
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchData()
    })

    const openModal = (mode, item = null) => {
      modalMode.value = mode
      if (mode === 'edit' && item) {
        form.value = { ...item }
      } else {
        form.value = { id: null, nama: '', nip: '', mapel: '', status: 'Aktif', jenisKelamin: 'L', jabatan: 'Guru Pertama' }
      }
      modalOpen.value = true
    }

    const saveGuru = () => {
      if (modalMode.value === 'tambah') {
        guruList.value.unshift({
          id: Date.now(),
          ...form.value
        })
      } else {
        const idx = guruList.value.findIndex(g => g.id === form.value.id)
        if (idx !== -1) {
          guruList.value[idx] = { ...form.value }
        }
      }
      totalItems.value = guruList.value.length
      modalOpen.value = false
    }

    const confirmDelete = (item) => {
      if (confirm(`Hapus data guru ${item.nama}?`)) {
        guruList.value = guruList.value.filter(g => g.id !== item.id)
        totalItems.value = guruList.value.length
      }
    }

    return {
      loading,
      errorMessage,
      searchQuery,
      statusFilter,
      guruList,
      totalItems,
      modalOpen,
      modalMode,
      form,
      fetchData,
      openModal,
      saveGuru,
      confirmDelete
    }
  }
}
</script>
