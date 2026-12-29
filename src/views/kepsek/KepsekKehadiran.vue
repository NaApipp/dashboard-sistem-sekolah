<script setup>
import { computed, ref } from 'vue'

const selectedPeriod = ref('Desember 2026')
const activeFilter = ref('all')
const searchQuery = ref('')
const toastMessage = ref('')
let toastTimer = null

const students = [
  { id: 1, name: 'Dimas Saputra', nisn: 'NISN 0081928311', classroom: 'XI IPS 2', sick: 2, permit: 1, absent: 5, status: 'warning', statusLabel: 'Panggilan Wali', actionLabel: 'Koordinasi', toast: 'Catatan koordinasi dikirim ke Wali Kelas XI IPS 2.' },
  { id: 2, name: 'Rizky Ramadhan', nisn: 'NISN 0094827112', classroom: 'X IPA 4', sick: 3, permit: 2, absent: 4, status: 'warning', statusLabel: 'Panggilan Wali', actionLabel: 'Koordinasi', toast: 'Catatan koordinasi dikirim ke Wali Kelas X IPA 4.' },
  { id: 3, name: 'Fajar Pratama', nisn: 'NISN 0073819204', classroom: 'XII IPS 1', sick: 1, permit: 2, absent: 3, status: 'warning', statusLabel: 'Pembinaan BK', actionLabel: 'Koordinasi', toast: 'Catatan pembinaan diteruskan ke Guru BK.' },
  { id: 4, name: 'Aulia Rahmawati', nisn: 'NISN 0074928173', classroom: 'XII IPS 1', sick: 1, permit: 4, absent: 1, status: 'normal', statusLabel: 'Pantauan', actionLabel: 'Detail', toast: 'Riwayat kehadiran Aulia Rahmawati dibuka.' },
  { id: 5, name: 'Nadia Putri', nisn: 'NISN 0087712934', classroom: 'XI IPA 3', sick: 4, permit: 0, absent: 0, status: 'normal', statusLabel: 'Surat Dokter', actionLabel: 'Detail', toast: 'Riwayat kehadiran Nadia Putri dibuka.' },
]

const filteredStudents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return students.filter((s) => {
    const matchStatus = activeFilter.value === 'all' || s.status === activeFilter.value
    const matchText = !q || `${s.name} ${s.nisn} ${s.classroom}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2600)
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Ringkasan Kehadiran Sekolah</h1>
        <p class="text-xs text-slate-500">{{ selectedPeriod }} • Semester Ganjil TA 2026/2027 • Mode Baca Saja</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select
          v-model="selectedPeriod"
          aria-label="Filter Periode"
          class="hidden sm:block rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        >
          <option>Desember 2026</option>
          <option>November 2026</option>
          <option>Semester Ganjil 2026/2027</option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="showToast('Rekap kehadiran seluruh rombel (PDF) siap diunduh.')"
        >
          Ekspor Rekap
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan KPI Kehadiran" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Rata-rata Kehadiran Bulan Ini</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">96,2%</span>
        <span class="text-xs text-green-800">+0,6% dari bulan lalu</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Siswa Hadir Hari Ini</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">1.382</span>
        <span class="text-xs text-slate-500">Dari 1.428 siswa aktif</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Perlu Perhatian (Alfa ≥ 3x)</span>
        <span class="text-3xl font-bold text-red-700 tabular-nums">18 Siswa</span>
        <span class="text-xs text-amber-800">Tersebar di 7 rombel</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Kehadiran Guru Hari Ini</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">98,7%</span>
        <span class="text-xs text-slate-500">77 hadir • 1 izin dinas</span>
      </article>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-base text-slate-900">Kehadiran per Tingkat Kelas</h2>
            <p class="text-xs text-slate-500">Akumulasi kehadiran efektif siswa pada Desember 2026</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 font-mono text-xs">42 Rombel</span>
        </div>
        <div class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas X (14 Rombel • 492 Siswa)</span>
              <span class="font-mono text-green-700 font-semibold tabular-nums">97,1%</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-green-700 rounded-full" style="width: 97.1%" /></div>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas XI (14 Rombel • 478 Siswa)</span>
              <span class="font-mono text-blue-600 font-semibold tabular-nums">95,4%</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width: 95.4%" /></div>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas XII (14 Rombel • 458 Siswa)</span>
              <span class="font-mono text-blue-600 font-semibold tabular-nums">96,0%</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-blue-600 rounded-full" style="width: 96%" /></div>
          </div>
        </div>
      </article>

      <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-base text-slate-900">Rombel Kehadiran Terendah</h2>
          <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">Pantauan</span>
        </div>
        <div class="divide-y divide-slate-200">
          <div class="py-2.5 flex items-center justify-between">
            <div><p class="text-sm font-medium text-slate-900">1. XI IPS 2</p><p class="text-xs text-slate-500">Wali: Drs. Budi Raharjo</p></div>
            <span class="font-mono text-xs text-red-700 font-semibold tabular-nums">89,4%</span>
          </div>
          <div class="py-2.5 flex items-center justify-between">
            <div><p class="text-sm font-medium text-slate-900">2. X IPA 4</p><p class="text-xs text-slate-500">Wali: Rina Kusuma, S.Pd</p></div>
            <span class="font-mono text-xs text-amber-700 font-semibold tabular-nums">91,2%</span>
          </div>
          <div class="py-2.5 flex items-center justify-between">
            <div><p class="text-sm font-medium text-slate-900">3. XII IPS 1</p><p class="text-xs text-slate-500">Wali: Dian Permata, M.Pd</p></div>
            <span class="font-mono text-xs text-amber-700 font-semibold tabular-nums">92,8%</span>
          </div>
        </div>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: 'Semua (5)' },
            { key: 'warning', label: 'Perlu Tindak Lanjut (3)' },
            { key: 'normal', label: 'Pantauan Ringan (2)' },
          ]"
          :key="tab.key"
          type="button"
          class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
          :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Cari siswa atau kelas..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      >
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div class="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
        <h2 class="font-semibold text-sm text-slate-900">Daftar Siswa dengan Ketidakhadiran Tinggi</h2>
        <span class="text-xs text-slate-500">Sinkron dari Absensi Harian Guru</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Nama Siswa</th>
              <th class="px-4 py-3">Kelas</th>
              <th class="px-4 py-3 text-center">Sakit</th>
              <th class="px-4 py-3 text-center">Izin</th>
              <th class="px-4 py-3 text-center">Alfa</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="s in filteredStudents" :key="s.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ s.name }}</p>
                <p class="font-mono text-xs text-slate-500">{{ s.nisn }}</p>
              </td>
              <td class="px-4 py-3.5">{{ s.classroom }}</td>
              <td class="px-4 py-3.5 text-center tabular-nums">{{ s.sick }}</td>
              <td class="px-4 py-3.5 text-center tabular-nums">{{ s.permit }}</td>
              <td class="px-4 py-3.5 text-center tabular-nums" :class="s.absent >= 4 ? 'font-semibold text-red-700' : s.absent === 3 ? 'font-semibold text-amber-700' : 'text-slate-700'">{{ s.absent }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="s.status === 'warning' ? 'bg-amber-100 text-amber-800' : s.statusLabel === 'Surat Dokter' ? 'bg-green-100 text-green-800' : 'bg-blue-50 text-blue-800'"
                >
                  {{ s.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  type="button"
                  class="cursor-pointer"
                  :class="s.actionLabel === 'Koordinasi' ? 'px-2.5 py-1 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700' : 'text-xs font-medium text-blue-600 hover:underline'"
                  @click="showToast(s.toast)"
                >
                  {{ s.actionLabel }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
