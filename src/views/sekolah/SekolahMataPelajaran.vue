<template>
  <div class="space-y-gutter-lg">
    <!-- Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Daftar Mata Pelajaran</h2>
        <p class="text-body-sm text-text-secondary mt-1">Kelola kurikulum, standar KKM, alokasi jam pelajaran, dan kelompok mata pelajaran.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Tambah Mata Pelajaran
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
            placeholder="Cari mata pelajaran atau kode..."
            class="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-body-md text-text-primary focus:outline-none focus:border-primary"
            @input="fetchData"
          >
        </div>
        <select v-model="kelompokFilter" class="bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" @change="fetchData">
          <option value="Semua">Semua Kelompok</option>
          <option value="Wajib Nasional">Wajib Nasional</option>
          <option value="Peminatan MIPA">Peminatan MIPA</option>
          <option value="Peminatan IPS">Peminatan IPS</option>
          <option value="Muatan Lokal">Muatan Lokal</option>
        </select>
      </div>
      <div class="text-body-sm text-text-secondary">
        Total Mapel: <span class="font-mono font-medium text-text-primary">{{ totalItems }}</span>
      </div>
    </div>

    <!-- State 1: Memuat (Loading) -->
    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat mata pelajaran...
    </div>

    <!-- State 3: Galat (Error) -->
    <div v-else-if="errorMessage" class="bg-error/10 border border-error/20 rounded-lg p-6 text-center text-error space-y-3">
      <p>{{ errorMessage }}</p>
      <button @click="fetchData" class="px-4 py-2 bg-error text-on-error rounded-md text-label-md font-label">Coba Lagi</button>
    </div>

    <!-- State 2: Kosong (Empty) -->
    <div v-else-if="mapelList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <BookMarked class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada mata pelajaran ditemukan</p>
      <p class="text-body-sm">Coba ubah kata kunci pencarian atau filter kelompok.</p>
    </div>

    <!-- State 4: Terisi (Filled) & Tabel Utama -->
    <div v-else class="bg-surface border border-border rounded-lg shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-border">
          <thead class="bg-surface-subtle">
            <tr>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Kode</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Nama Mata Pelajaran</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Kelompok</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">KKM</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Alokasi</th>
              <th scope="col" class="px-6 py-3 text-right font-label text-label-sm text-text-secondary uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-surface">
            <tr v-for="mapel in mapelList" :key="mapel.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap font-mono font-medium text-text-primary text-mono-sm">{{ mapel.kode }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-primary font-medium">{{ mapel.nama }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm bg-primary-soft text-on-primary-soft">
                  {{ mapel.kelompok }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap font-mono text-body-md text-text-secondary">{{ mapel.kkm }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ mapel.alokasi }} JP/mgg</td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
                <button @click="openModal('edit', mapel)" class="text-primary hover:underline mr-3">Edit</button>
                <button @click="confirmDelete(mapel)" class="text-error hover:underline">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div class="px-6 py-4 bg-surface border-t border-border flex items-center justify-between">
        <div class="text-body-sm text-text-secondary">
          Menampilkan <span class="font-medium text-text-primary">{{ mapelList.length }}</span> dari <span class="font-medium text-text-primary">{{ totalItems }}</span> data mapel
        </div>
        <div class="flex items-center gap-2">
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Sebelumnya</button>
          <button class="px-3 py-1.5 bg-primary text-on-primary rounded-md text-body-sm font-medium">1</button>
          <button class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium disabled:opacity-50" disabled>Berikutnya</button>
        </div>
      </div>
    </div>

    <!-- Modal Tambah / Edit Mata Pelajaran -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">{{ modalMode === 'tambah' ? 'Tambah Mata Pelajaran Baru' : 'Edit Mata Pelajaran' }}</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="saveMapel" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Kode Mapel</label>
            <input v-model="form.kode" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary font-mono focus:outline-none focus:border-primary" placeholder="Contoh: MTK-W">
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Nama Mata Pelajaran</label>
            <input v-model="form.nama" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Nama mata pelajaran">
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Kelompok</label>
            <select v-model="form.kelompok" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
              <option value="Wajib Nasional">Wajib Nasional</option>
              <option value="Peminatan MIPA">Peminatan MIPA</option>
              <option value="Peminatan IPS">Peminatan IPS</option>
              <option value="Muatan Lokal">Muatan Lokal</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Nilai KKM</label>
              <input v-model.number="form.kkm" type="number" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary font-mono focus:outline-none focus:border-primary" placeholder="75">
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Alokasi JP / Minggu</label>
              <input v-model.number="form.alokasi" type="number" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary font-mono focus:outline-none focus:border-primary" placeholder="4">
            </div>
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
import { Plus, Search, BookMarked, X } from 'lucide-vue-next'
import { getMapelList } from './../../services/api/mapel'

export default {
  name: 'SekolahMataPelajaran',
  setup() {
    const loading = ref(true)
    const errorMessage = ref('')
    const searchQuery = ref('')
    const kelompokFilter = ref('Semua')
    const mapelList = ref([])
    const totalItems = ref(0)

    const modalOpen = ref(false)
    const modalMode = ref('tambah')
    const form = ref({ id: null, kode: '', nama: '', kelompok: 'Wajib Nasional', kkm: 75, alokasi: 4 })

    const fetchData = async () => {
      loading.value = true
      errorMessage.value = ''
      try {
        const res = await getMapelList({ search: searchQuery.value })
        mapelList.value = res.items || res.data || res || []
        totalItems.value = res.meta?.total ?? res.total ?? mapelList.value.length
      } catch (err) {
        errorMessage.value = 'Gagal memuat data mata pelajaran dari server.'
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
        form.value = { id: null, kode: '', nama: '', kelompok: 'Wajib Nasional', kkm: 75, alokasi: 4 }
      }
      modalOpen.value = true
    }

    const saveMapel = () => {
      if (modalMode.value === 'tambah') {
        mapelList.value.unshift({
          id: Date.now(),
          ...form.value
        })
      } else {
        const idx = mapelList.value.findIndex(m => m.id === form.value.id)
        if (idx !== -1) {
          mapelList.value[idx] = { ...form.value }
        }
      }
      totalItems.value = mapelList.value.length
      modalOpen.value = false
    }

    const confirmDelete = (item) => {
      if (confirm(`Hapus mata pelajaran ${item.nama}?`)) {
        mapelList.value = mapelList.value.filter(m => m.id !== item.id)
        totalItems.value = mapelList.value.length
      }
    }

    return {
      loading,
      errorMessage,
      searchQuery,
      kelompokFilter,
      mapelList,
      totalItems,
      modalOpen,
      modalMode,
      form,
      fetchData,
      openModal,
      saveMapel,
      confirmDelete
    }
  }
}
</script>
