<template>
  <div class="space-y-gutter-lg">
    <!-- Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Pengaturan Tahun Ajaran & Semester</h2>
        <p class="text-body-sm text-text-secondary mt-1">Kelola kalender akademik, semester aktif, dan arsip tahun ajaran.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Tambah Tahun Ajaran
        </button>
      </div>
    </div>

    <!-- State 1: Memuat (Loading) -->
    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat data tahun ajaran...
    </div>

    <!-- State 3: Galat (Error) -->
    <div v-else-if="errorMessage" class="bg-error/10 border border-error/20 rounded-lg p-6 text-center text-error space-y-3">
      <p>{{ errorMessage }}</p>
      <button @click="fetchData" class="px-4 py-2 bg-error text-on-error rounded-md text-label-md font-label">Coba Lagi</button>
    </div>

    <!-- State 2: Kosong (Empty) -->
    <div v-else-if="tahunList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <CalendarRange class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada tahun ajaran ditemukan</p>
    </div>

    <!-- State 4: Terisi (Filled) & Tabel Utama -->
    <div v-else class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-border">
          <thead class="bg-surface-subtle">
            <tr>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Tahun Ajaran</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Semester</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Periode Tanggal</th>
              <th scope="col" class="px-6 py-3 text-left font-label text-label-sm text-text-secondary uppercase tracking-wider">Status</th>
              <th scope="col" class="px-6 py-3 text-right font-label text-label-sm text-text-secondary uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border bg-surface">
            <tr v-for="item in tahunList" :key="item.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap font-mono font-bold text-text-primary">{{ item.tahun }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-primary font-medium">{{ item.semester }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-body-md text-text-secondary">{{ item.mulai }} s.d. {{ item.selesai }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="item.status === 'Aktif' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-text-secondary'" class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm">
                  {{ item.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-body-sm font-medium">
                <button v-if="item.status !== 'Aktif'" @click="setAktif(item)" class="text-primary hover:underline font-medium mr-3">Jadikan Aktif</button>
                <span v-else class="text-success font-medium mr-3">Sedang Aktif</span>
                <button @click="confirmDelete(item)" class="text-error hover:underline">Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Tambah Tahun Ajaran -->
    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">Tambah Tahun Ajaran Baru</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="saveTahun" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Tahun Ajaran</label>
            <input v-model="form.tahun" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary font-mono focus:outline-none focus:border-primary" placeholder="Contoh: 2027/2028">
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Semester</label>
            <select v-model="form.semester" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Tanggal Mulai</label>
              <input v-model="form.mulai" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="12 Juli 2027">
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Tanggal Selesai</label>
              <input v-model="form.selesai" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="18 Des 2027">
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
import { CalendarRange, Plus, CheckCircle, X } from 'lucide-vue-next'
import { getTahunAjaranList } from './../../services/api/tahunAjaran'

export default {
  name: 'SekolahTahunAjaran',
  components: {
    CalendarRange,
    Plus,
    CheckCircle,
    X
  },
  setup() {
    const loading = ref(true)
    const errorMessage = ref('')
    const tahunList = ref([])
    const totalItems = ref(0)

    const modalOpen = ref(false)
    const form = ref({ tahun: '2027/2028', semester: 'Ganjil', mulai: '', selesai: '' })

    const fetchData = async () => {
      loading.value = true
      errorMessage.value = ''
      try {
        const res = await getTahunAjaranList()
        tahunList.value = Array.isArray(res) ? res : (res.data || res.items || [])
        totalItems.value = res.meta?.total ?? res.total ?? tahunList.value.length
      } catch (err) {
        errorMessage.value = 'Gagal memuat data tahun ajaran dari server.'
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchData()
    })

    const setAktif = (item) => {
      tahunList.value.forEach(t => t.status = 'Selesai')
      item.status = 'Aktif'
    }

    const openModal = () => {
      form.value = { tahun: '2027/2028', semester: 'Ganjil', mulai: '', selesai: '' }
      modalOpen.value = true
    }

    const saveTahun = () => {
      tahunList.value.unshift({
        id: Date.now(),
        ...form.value,
        status: 'Selesai'
      })
      totalItems.value = tahunList.value.length
      modalOpen.value = false
    }

    const confirmDelete = (item) => {
      if (confirm(`Hapus tahun ajaran ${item.tahun} - ${item.semester}?`)) {
        tahunList.value = tahunList.value.filter(t => t.id !== item.id)
        totalItems.value = tahunList.value.length
      }
    }

    return {
      loading,
      errorMessage,
      tahunList,
      totalItems,
      modalOpen,
      form,
      fetchData,
      setAktif,
      openModal,
      saveTahun,
      confirmDelete
    }
  }
}
</script>
