<template>
  <div class="space-y-gutter-lg">
    <!-- Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Manajemen Kelas & Rombel</h2>
        <p class="text-body-sm text-text-secondary mt-1">Kelola rombongan belajar, kapasitas kelas, dan penunjukan wali kelas.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Tambah Kelas Baru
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
            placeholder="Cari nama kelas atau wali kelas..."
            class="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-body-md text-text-primary focus:outline-none focus:border-primary"
            @input="fetchData"
          >
        </div>
      </div>
      <div class="text-body-sm text-text-secondary">
        Total Rombel: <span class="font-mono font-medium text-text-primary">{{ totalItems }}</span>
      </div>
    </div>

    <!-- State 1: Memuat (Loading) -->
    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat data kelas dan rombel...
    </div>

    <!-- State 3: Galat (Error) -->
    <div v-else-if="errorMessage" class="bg-error/10 border border-error/20 rounded-lg p-6 text-center text-error space-y-3">
      <p>{{ errorMessage }}</p>
      <button @click="fetchData" class="px-4 py-2 bg-error text-on-error rounded-md text-label-md font-label">Coba Lagi</button>
    </div>

    <!-- State 2: Kosong (Empty) -->
    <div v-else-if="kelasList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <School class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada kelas ditemukan</p>
      <p class="text-body-sm">Coba ubah kata kunci pencarian.</p>
    </div>

    <!-- State 4: Terisi (Filled) & Tabel Utama -->
    <div v-else class="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-border">
          <thead class="bg-surface-subtle">
            <tr>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Nama Kelas</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Tingkat / Fase</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Wali Kelas</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Kapasitas / Siswa</th>
              <th scope="col" class="px-6 py-3 text-right font-label text-label-sm text-text-secondary uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-surface">
            <tr v-for="kelas in kelasList" :key="kelas.id || kelas._id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center font-label text-label-md">
                    {{ (kelas.kelas || kelas.name || 'K').charAt(0) }}
                  </div>
                  <div class="text-body-md font-medium text-text-primary">{{ kelas.kelas || kelas.name || '-' }}</div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-primary font-medium">{{ kelas.tingkat || kelas.grade || '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ kelas.waliKelas || kelas.homeroomTeacher || '-' }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm bg-success-soft text-on-success-soft">
                  {{ kelas.kapasitas }} Siswa
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
                <button @click="openModal('edit', kelas)" class="text-primary hover:underline mr-3">Edit</button>
                <button @click="confirmDelete(kelas)" class="text-error hover:underline">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div class="px-6 py-4 bg-surface border-t border-border flex items-center justify-between">
        <div class="text-body-sm text-text-secondary">
          Menampilkan <span class="font-medium text-text-primary">{{ kelasList.length }}</span> dari <span class="font-medium text-text-primary">{{ totalItems }}</span> data kelas
        </div>
        <div class="flex items-center gap-2">
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Sebelumnya</button>
          <button class="px-3 py-1.5 bg-primary text-on-primary rounded-md text-body-sm font-medium">1</button>
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Berikutnya</button>
        </div>
      </div>
    </div>

    <!-- Modal Tambah / Edit Kelas -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-lg w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">{{ modalMode === 'tambah' ? 'Tambah Kelas Baru' : 'Edit Data Kelas' }}</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="saveKelas" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Nama Kelas / Rombel</label>
            <input v-model="form.kelas" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: XII IPA 1">
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Tingkat / Fase</label>
            <select v-model="form.tingkat" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
              <option value="X (Fase E)">X (Fase E)</option>
              <option value="XI (Fase F)">XI (Fase F)</option>
              <option value="XII (Fase F)">XII (Fase F)</option>
            </select>
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Wali Kelas</label>
            <input v-model="form.waliKelas" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nama wali kelas & gelar">
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Kapasitas (Terisi / Maksimal)</label>
            <input v-model="form.kapasitas" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Contoh: 34 / 36">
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
import { Plus, Search, School, X } from 'lucide-vue-next'
import { getKelasList } from './../../services/api/kelas'

export default {
  name: 'SekolahKelasRombel',
  setup() {
    const loading = ref(true)
    const errorMessage = ref('')
    const searchQuery = ref('')
    const kelasList = ref([])
    const totalItems = ref(0)

    const modalOpen = ref(false)
    const modalMode = ref('tambah')
    const form = ref({ id: null, kelas: '', tingkat: 'XI (Fase F)', waliKelas: '', kapasitas: '32 / 36' })

    const fetchData = async () => {
      loading.value = true
      errorMessage.value = ''
      try {
        const res = await getKelasList({ search: searchQuery.value })
        kelasList.value = Array.isArray(res) ? res : (res.data || res.items || [])
        totalItems.value = res.meta?.total ?? res.total ?? kelasList.value.length
      } catch (err) {
        errorMessage.value = 'Gagal memuat data kelas dari server.'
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
        form.value = { id: null, kelas: '', tingkat: 'XI (Fase F)', waliKelas: '', kapasitas: '32 / 36' }
      }
      modalOpen.value = true
    }

    const saveKelas = () => {
      if (modalMode.value === 'tambah') {
        kelasList.value.unshift({
          id: Date.now(),
          ...form.value
        })
      } else {
        const idx = kelasList.value.findIndex(k => k.id === form.value.id)
        if (idx !== -1) {
          kelasList.value[idx] = { ...form.value }
        }
      }
      totalItems.value = kelasList.value.length
      modalOpen.value = false
    }

    const confirmDelete = (item) => {
      if (confirm(`Hapus data kelas ${item.kelas}?`)) {
        kelasList.value = kelasList.value.filter(k => k.id !== item.id)
        totalItems.value = kelasList.value.length
      }
    }

    return {
      loading,
      errorMessage,
      searchQuery,
      kelasList,
      totalItems,
      modalOpen,
      modalMode,
      form,
      fetchData,
      openModal,
      saveKelas,
      confirmDelete
    }
  }
}
</script>
