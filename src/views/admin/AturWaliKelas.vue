<template>
  <div class="min-h-screen flex bg-background text-text-primary">
    <!-- Sidebar -->
    <aside class="w-64 bg-secondary text-on-secondary flex flex-col justify-between border-r border-slate-800 shrink-0 hidden lg:flex">
      <div class="flex flex-col">
        <div class="p-4 border-b border-slate-800 flex items-center gap-3">
          <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center font-bold">🏫</div>
          <div>
            <span class="font-headline text-title-md text-on-secondary">SIMS</span>
            <p class="text-xs text-accent">SMA Negeri 1 Nusantara</p>
          </div>
        </div>
        <div class="p-4">
          <div class="p-2 rounded bg-slate-800 text-xs flex justify-between items-center">
            <span class="text-slate-400">Mode Akses</span>
            <span class="text-accent font-semibold">Admin Sekolah / TU</span>
          </div>
        </div>
        <nav class="px-2 space-y-1">
          <router-link to="/admin/dashboard" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Dashboard</router-link>
          <router-link to="/admin/siswa" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Data Siswa</router-link>
          <router-link to="/admin/guru" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Guru & Staf</router-link>
          <router-link to="/admin/kelas" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Kelas & Rombel</router-link>
          <router-link to="/admin/atur-wali-kelas" class="flex items-center gap-3 px-3 py-2 rounded-md bg-primary text-white text-sm">Atur Wali Kelas</router-link>
          <router-link to="/admin/kelola-akun" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Kelola Akun</router-link>
          <router-link to="/admin/mapel" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Mata Pelajaran</router-link>
          <router-link to="/admin/tahun-ajaran" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Tahun Ajaran</router-link>
        </nav>
      </div>
      <div class="p-4 border-t border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">RW</div>
          <div class="text-xs">
            <p class="font-semibold text-white">Rina Wulandari</p>
            <p class="text-slate-400">Admin TU</p>
          </div>
        </div>
        <router-link to="/auth/login" class="text-slate-400 hover:text-white">🚪</router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="bg-surface border-b border-border px-6 py-3 flex items-center justify-between">
        <div class="flex items-center gap-2 text-sm text-text-secondary">
          <router-link to="/admin/dashboard" class="hover:text-primary">SIMS</router-link>
          <span>/</span>
          <span>Data Induk</span>
          <span>/</span>
          <span class="text-text-primary font-semibold">Atur Wali Kelas</span>
        </div>
        <div class="px-3 py-1 bg-surface-subtle border border-border rounded text-xs font-medium">
          📅 TA 2026/2027 • Ganjil
        </div>
      </header>

      <main class="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 class="text-headline-md font-bold text-text-primary">Pengaturan Wali Kelas</h1>
            <p class="text-body-md text-text-secondary">Tetapkan dan kelola guru wali kelas untuk 42 rombongan belajar aktif.</p>
          </div>
          <div class="flex gap-2">
            <button @click="autoAssign" class="px-4 py-2 border border-border bg-surface hover:bg-surface-subtle text-sm rounded-lg font-semibold flex items-center gap-2">
              ✨ Rekomendasi Otomatis (3 Kosong)
            </button>
            <button @click="saveChanges" class="px-4 py-2 bg-primary text-white hover:bg-blue-700 text-sm rounded-lg font-semibold flex items-center gap-2">
              💾 Simpan Semua Perubahan
            </button>
          </div>
        </div>

        <!-- KPI -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Total Rombel Aktif</span>
            <p class="text-2xl font-bold text-text-primary">42 Kelas</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Sudah Memiliki Wali Kelas</span>
            <p class="text-2xl font-bold text-success">39 Kelas (92.9%)</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Belum Ada Wali Kelas</span>
            <p class="text-2xl font-bold text-warning">3 Kelas</p>
          </div>
        </div>

        <!-- Filter -->
        <div class="bg-surface border border-border rounded-xl p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input v-model="searchQuery" type="text" placeholder="Cari kelas atau nama wali kelas..." class="w-full px-3 py-2 border border-border rounded-lg text-sm bg-surface">
          <select v-model="filterTingkat" class="px-3 py-2 border border-border rounded-lg text-sm bg-surface">
            <option value="">Semua Tingkat</option>
            <option value="X">Kelas X</option>
            <option value="XI">Kelas XI</option>
            <option value="XII">Kelas XII</option>
          </select>
          <select v-model="filterStatus" class="px-3 py-2 border border-border rounded-lg text-sm bg-surface">
            <option value="">Semua Status Penugasan</option>
            <option value="terisi">Sudah Ada Wali</option>
            <option value="kosong">Belum Ada Wali</option>
          </select>
        </div>

        <!-- Table -->
        <div class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-xs text-text-secondary uppercase">
                <th class="px-4 py-3">Kelas / Rombel</th>
                <th class="px-4 py-3">Jurusan</th>
                <th class="px-4 py-3">Siswa</th>
                <th class="px-4 py-3">Pilih / Ubah Wali Kelas</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-sm">
              <tr v-for="item in filteredList" :key="item.id" class="hover:bg-surface-subtle">
                <td class="px-4 py-3 font-semibold text-text-primary">{{ item.namaKelas }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ item.jurusan }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ item.jumlahSiswa }} Siswa</td>
                <td class="px-4 py-3">
                  <select v-model="item.waliKelas" class="w-full px-2.5 py-1.5 border border-border rounded text-sm bg-surface">
                    <option value="">-- Pilih Guru Wali --</option>
                    <option v-for="guru in listGuru" :key="guru" :value="guru">{{ guru }}</option>
                  </select>
                </td>
                <td class="px-4 py-3">
                  <span :class="item.waliKelas ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'" class="px-2 py-0.5 rounded text-xs font-semibold">
                    {{ item.waliKelas ? 'Aktif' : 'Belum Ditugaskan' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right">
                  <button @click="resetWali(item)" class="text-xs text-primary hover:underline font-semibold">Reset</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')
const filterTingkat = ref('')
const filterStatus = ref('')

const listGuru = [
  'Drs. H. Ahmad Fauzi, M.Pd',
  'Siti Aminah, S.Pd',
  'Budi Santoso, M.Si',
  'Dewi Lestari, S.Pd',
  'Eko Prasetyo, S.Kom',
  'Fitri Handayani, S.Pd'
]

const kelasList = ref([
  { id: 1, namaKelas: 'X MIPA 1', jurusan: 'MIPA', jumlahSiswa: 36, waliKelas: 'Siti Aminah, S.Pd' },
  { id: 2, namaKelas: 'X MIPA 2', jurusan: 'MIPA', jumlahSiswa: 35, waliKelas: 'Budi Santoso, M.Si' },
  { id: 3, namaKelas: 'X IPS 1', jurusan: 'IPS', jumlahSiswa: 36, waliKelas: '' },
  { id: 4, namaKelas: 'XI MIPA 1', jurusan: 'MIPA', jumlahSiswa: 34, waliKelas: 'Dewi Lestari, S.Pd' },
  { id: 5, namaKelas: 'XI IPS 2', jurusan: 'IPS', jumlahSiswa: 35, waliKelas: '' },
  { id: 6, namaKelas: 'XII MIPA 1', jurusan: 'MIPA', jumlahSiswa: 32, waliKelas: 'Eko Prasetyo, S.Kom' },
  { id: 7, namaKelas: 'XII IPS 3', jurusan: 'IPS', jumlahSiswa: 33, waliKelas: '' }
])

const filteredList = computed(() => {
  return kelasList.value.filter(item => {
    const matchSearch = item.namaKelas.toLowerCase().includes(searchQuery.value.toLowerCase()) || (item.waliKelas && item.waliKelas.toLowerCase().includes(searchQuery.value.toLowerCase()))
    const matchTingkat = !filterTingkat.value || item.namaKelas.startsWith('Kelas ' + filterTingkat.value) || item.namaKelas.startsWith(filterTingkat.value)
    const matchStatus = !filterStatus.value || (filterStatus.value === 'terisi' ? item.waliKelas : !item.waliKelas)
    return matchSearch && matchTingkat && matchStatus
  })
})

function autoAssign() {
  kelasList.value.forEach(item => {
    if (!item.waliKelas) {
      item.waliKelas = listGuru[Math.floor(Math.random() * listGuru.length)]
    }
  })
  alert('Rekomendasi otomatis berhasil diterapkan pada kelas kosong!')
}

function saveChanges() {
  alert('Seluruh perubahan penugasan wali kelas berhasil disimpan!')
}

function resetWali(item) {
  item.waliKelas = ''
}
</script>
