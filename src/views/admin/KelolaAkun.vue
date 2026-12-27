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
          <router-link to="/admin/atur-wali-kelas" class="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:bg-slate-800 hover:text-white text-sm">Atur Wali Kelas</router-link>
          <router-link to="/admin/kelola-akun" class="flex items-center gap-3 px-3 py-2 rounded-md bg-primary text-white text-sm">Kelola Akun</router-link>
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
        <router-link :to="tenantPath('/auth/login')" class="text-slate-400 hover:text-white">🚪</router-link>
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
          <span class="text-text-primary font-semibold">Kelola Akun</span>
        </div>
        <div class="px-3 py-1 bg-surface-subtle border border-border rounded text-xs font-medium">
          📅 TA 2026/2027 • Ganjil
        </div>
      </header>

      <main class="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 class="text-headline-md font-bold text-text-primary">Kelola Akun Siswa & Guru</h1>
            <p class="text-body-md text-text-secondary">Kelola kredensial login portal SIMS, reset kata sandi, dan buat akun massal.</p>
          </div>
          <div class="flex gap-2">
            <button @click="exportCredential" class="px-4 py-2 border border-border bg-surface hover:bg-surface-subtle text-sm rounded-lg font-semibold flex items-center gap-2">
              📥 Ekspor Kredensial
            </button>
            <button @click="bulkCreate" class="px-4 py-2 bg-primary text-white hover:bg-blue-700 text-sm rounded-lg font-semibold flex items-center gap-2">
              ✨ Buat Akun Massal
            </button>
          </div>
        </div>

        <!-- KPI -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Total Pengguna</span>
            <p class="text-2xl font-bold text-text-primary">1.522</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Akun Siswa Aktif</span>
            <p class="text-2xl font-bold text-success">1.386</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Akun Guru Aktif</span>
            <p class="text-2xl font-bold text-success">91</p>
          </div>
          <div class="bg-surface border border-border rounded-xl p-4 shadow-sm">
            <span class="text-xs text-text-secondary">Siap Generate</span>
            <p class="text-2xl font-bold text-primary">45</p>
          </div>
        </div>

        <!-- Filter -->
        <div class="bg-surface border border-border rounded-xl p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input v-model="searchQuery" type="text" placeholder="Cari nama atau username / NISN / NIP..." class="w-full px-3 py-2 border border-border rounded-lg text-sm bg-surface">
          <select v-model="filterRole" class="px-3 py-2 border border-border rounded-lg text-sm bg-surface">
            <option value="">Semua Role</option>
            <option value="Siswa">Siswa</option>
            <option value="Guru">Guru / Staf</option>
          </select>
          <select v-model="filterStatus" class="px-3 py-2 border border-border rounded-lg text-sm bg-surface">
            <option value="">Semua Status Akun</option>
            <option value="Aktif">Aktif</option>
            <option value="Belum Dibuat">Belum Dibuat</option>
          </select>
        </div>

        <!-- Table -->
        <div class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-xs text-text-secondary uppercase">
                <th class="px-4 py-3">Nama Pengguna</th>
                <th class="px-4 py-3">Role / Kategori</th>
                <th class="px-4 py-3">Username (NISN/NIP)</th>
                <th class="px-4 py-3">Status Akun</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-sm">
              <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-surface-subtle">
                <td class="px-4 py-3 font-semibold text-text-primary">{{ user.name }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ user.role }}</td>
                <td class="px-4 py-3 font-mono text-xs">{{ user.username }}</td>
                <td class="px-4 py-3">
                  <span :class="user.status === 'Aktif' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'" class="px-2 py-0.5 rounded text-xs font-semibold">
                    {{ user.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right space-x-2">
                  <button @click="resetPassword(user)" class="text-xs text-primary hover:underline font-semibold">Reset Password</button>
                  <button @click="toggleStatus(user)" class="text-xs text-text-secondary hover:text-text-primary">
                    {{ user.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan' }}
                  </button>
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
const filterRole = ref('')
const filterStatus = ref('')

const users = ref([
  { id: 1, name: 'Budi Santoso', role: 'Siswa', username: '0089123456', status: 'Aktif' },
  { id: 2, name: 'Siti Aminah, S.Pd', role: 'Guru', username: '198203122008012001', status: 'Aktif' },
  { id: 3, name: 'Dewi Lestari', role: 'Siswa', username: '0089654321', status: 'Belum Dibuat' },
  { id: 4, name: 'Ahmad Fauzi', role: 'Guru', username: '197501101998031002', status: 'Aktif' },
  { id: 5, name: 'Rian Hidayat', role: 'Siswa', username: '0089988776', status: 'Aktif' }
])

const filteredUsers = computed(() => {
  return users.value.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || u.username.includes(searchQuery.value)
    const matchRole = !filterRole.value || u.role === filterRole.value
    const matchStatus = !filterStatus.value || u.status === filterStatus.value
    return matchSearch && matchRole && matchStatus
  })
})

function exportCredential() {
  alert('Berhasil mengunduh rekap_kredensial_sims_2026.csv')
}

function bulkCreate() {
  users.value.forEach(u => {
    if (u.status === 'Belum Dibuat') {
      u.status = 'Aktif'
    }
  })
  alert('Semua akun tertunda berhasil dibuat secara massal!')
}

function resetPassword(user) {
  alert(`Password untuk ${user.name} (${user.username}) berhasil direset ke default!`)
}

function toggleStatus(user) {
  user.status = user.status === 'Aktif' ? 'Nonaktif' : 'Aktif'
}
</script>
