<template>
  <div class="space-y-gutter-lg">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Pengumuman Sekolah</h2>
        <p class="text-body-sm text-text-secondary mt-1">Pusat informasi, edaran resmi, dan pengumuman untuk guru, staf, dan siswa.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="openModal('tambah')" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 transition-colors shadow-sm">
          <Plus class="w-4 h-4" /> Buat Pengumuman Baru
        </button>
      </div>
    </div>

    <div class="bg-surface border border-border rounded-lg p-gutter-md flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md shadow-sm">
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm flex-1">
        <div class="relative flex-1 max-w-md">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari berdasarkan judul pengumuman..."
            class="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-body-md text-text-primary focus:outline-none focus:border-primary"
          >
        </div>
        <select v-model="targetFilter" class="bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
          <option value="Semua">Semua Target</option>
          <option value="Semua Siswa">Semua Siswa</option>
          <option value="Semua Guru & Staf">Semua Guru & Staf</option>
          <option value="Guru Mata Pelajaran">Guru Mata Pelajaran</option>
        </select>
      </div>
      <div class="text-body-sm text-text-secondary">
        Total Pengumuman: <span class="font-mono font-medium text-text-primary">{{ pengumumanList.length }}</span>
      </div>
    </div>

    <div v-if="loading" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
      Memuat pengumuman...
    </div>

    <div v-else-if="pengumumanList.length === 0" class="bg-surface border border-border rounded-lg p-12 text-center text-text-secondary space-y-3">
      <Bell class="w-12 h-12 text-text-muted mx-auto" />
      <p class="text-title-md text-text-primary">Tidak ada pengumuman</p>
    </div>

    <div v-else class="grid grid-cols-1 gap-gutter-md">
      <div v-for="item in pengumumanList" :key="item.id" class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:border-border-strong transition-colors">
        <div class="space-y-2 flex-1">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm bg-primary-soft text-on-primary-soft">
              {{ item.target }}
            </span>
            <span class="inline-flex items-center gap-1 font-mono text-mono-sm text-text-secondary">
              <Calendar class="w-3.5 h-3.5" /> {{ item.tanggal }}
            </span>
          </div>
          <h3 class="text-title-lg font-headline text-text-primary">{{ item.judul }}</h3>
          <p class="text-body-md text-text-secondary">{{ item.isi }}</p>
        </div>
        <div class="flex items-center gap-2 shrink-0 self-end sm:self-start">
          <button @click="openModal('edit', item)" class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium text-primary hover:bg-surface-subtle">Edit</button>
          <button @click="confirmDelete(item)" class="px-3 py-1.5 border border-border rounded-md text-body-sm font-medium text-error hover:bg-surface-subtle">Hapus</button>
        </div>
      </div>
    </div>

    <div v-if="modalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/50 backdrop-blur-sm">
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-lg w-full overflow-hidden">
        <div class="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 class="text-title-lg font-headline text-text-primary">{{ modalMode === 'tambah' ? 'Buat Pengumuman Baru' : 'Edit Pengumuman' }}</h3>
          <button @click="modalOpen = false" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle"><X class="w-5 h-5" /></button>
        </div>
        <form @submit.prevent="savePengumuman" class="p-6 space-y-4">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Judul Pengumuman</label>
            <input v-model="form.judul" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Judul ringkas dan jelas">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Target Audiens</label>
              <select v-model="form.target" class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary">
                <option value="Semua Siswa">Semua Siswa</option>
                <option value="Semua Guru & Staf">Semua Guru & Staf</option>
                <option value="Guru Mata Pelajaran">Guru Mata Pelajaran</option>
                <option value="Wali Kelas">Wali Kelas</option>
              </select>
            </div>
            <div>
              <label class="block text-label-sm text-text-primary mb-1">Tanggal</label>
              <input v-model="form.tanggal" type="text" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="26 Des 2026">
            </div>
          </div>
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Isi Pengumuman / Pesan</label>
            <textarea v-model="form.isi" rows="4" required class="w-full bg-background border border-border rounded-md px-3 py-2 text-body-md text-text-primary focus:outline-none focus:border-primary" placeholder="Tuliskan isi pengumuman secara lengkap..."></textarea>
          </div>
          <div class="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <button type="button" @click="modalOpen = false" class="px-4 py-2 border border-border rounded-md text-label-md font-label text-text-secondary hover:bg-surface-subtle">Batal</button>
            <button type="submit" class="px-4 py-2 bg-primary text-on-primary rounded-md text-label-md font-label hover:bg-primary/90">Publikasikan</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { Plus, Search, Bell, X, Calendar } from 'lucide-vue-next'

export default {
  name: 'SekolahPengumuman',
  setup() {
    const loading = ref(false)
    const errorMessage = ref('')
    const searchQuery = ref('')
    const targetFilter = ref('Semua')

    const pengumumanList = ref([
      { id: 1, judul: 'Rapat Pleno Kenaikan Kelas dan Kelulusan', target: 'Semua Guru & Staf', tanggal: '24 Des 2026', isi: 'Diharapkan kehadiran seluruh dewan guru pada rapat pleno semester ganjil.' },
      { id: 2, judul: 'Jadwal Ujian Tengah Semester (UTS) Genap', target: 'Semua Siswa', tanggal: '20 Des 2026', isi: 'Pelaksanaan UTS akan dimulai minggu depan. Harap siswa melunasi administrasi.' },
      { id: 3, judul: 'Sosialisasi Kurikulum Merdeka Terbaru', target: 'Guru Mata Pelajaran', tanggal: '15 Des 2026', isi: 'Workshop penyusunan modul ajar berbasis proyek penguatan profil pelajar Pancasila.' },
    ])

    const modalOpen = ref(false)
    const modalMode = ref('tambah')
    const form = ref({ id: null, judul: '', target: 'Semua Siswa', tanggal: '26 Des 2026', isi: '' })

    const openModal = (mode, item = null) => {
      modalMode.value = mode
      if (mode === 'edit' && item) {
        form.value = { ...item }
      } else {
        form.value = { id: null, judul: '', target: 'Semua Siswa', tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }), isi: '' }
      }
      modalOpen.value = true
    }

    const savePengumuman = () => {
      if (modalMode.value === 'tambah') {
        pengumumanList.value.unshift({ id: Date.now(), ...form.value })
      } else {
        const idx = pengumumanList.value.findIndex(p => p.id === form.value.id)
        if (idx !== -1) {
          pengumumanList.value[idx] = { ...form.value }
        }
      }
      modalOpen.value = false
    }

    const confirmDelete = (item) => {
      if (confirm(`Hapus pengumuman "${item.judul}"?`)) {
        pengumumanList.value = pengumumanList.value.filter(p => p.id !== item.id)
      }
    }

    return {
      loading,
      errorMessage,
      searchQuery,
      targetFilter,
      pengumumanList,
      modalOpen,
      modalMode,
      form,
      openModal,
      savePengumuman,
      confirmDelete
    }
  }
}
</script>
