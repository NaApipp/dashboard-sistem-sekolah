<script setup>
import { computed, ref } from 'vue'

const selectedLevel = ref('Semua Tingkat')
const activeFilter = ref('all')
const searchQuery = ref('')
const toastMessage = ref('')
let toastTimer = null

const subjects = [
  { id: 1, name: 'Matematika Wajib', coordinator: 'Ratna Dewi, S.Pd', avg: '81,4', passRate: '90,8%', belowKkm: '9,2%', status: 'attention', statusLabel: 'Perlu Remedial' },
  { id: 2, name: 'Bahasa Indonesia', coordinator: 'Ahmad Fauzi, M.Pd', avg: '86,8', passRate: '96,9%', belowKkm: '3,1%', status: 'optimal', statusLabel: 'Optimal' },
  { id: 3, name: 'Bahasa Inggris', coordinator: 'Maya Sari, M.Pd', avg: '85,9', passRate: '95,5%', belowKkm: '4,5%', status: 'optimal', statusLabel: 'Optimal' },
  { id: 4, name: 'Fisika Peminatan', coordinator: 'Drs. Hendra Wijaya', avg: '80,2', passRate: '89,5%', belowKkm: '10,5%', status: 'attention', statusLabel: 'Perlu Remedial' },
  { id: 5, name: 'Informatika', coordinator: 'Budi Santoso, S.Si', avg: '88,4', passRate: '98,2%', belowKkm: '1,8%', status: 'optimal', statusLabel: 'Optimal' },
]

const topClasses = [
  { rank: '1. XII IPA 1', note: 'Ketuntasan KKM 100%', score: '89,2', tone: 'text-green-700' },
  { rank: '2. XI IPA 2', note: 'Ketuntasan KKM 97,1%', score: '87,8', tone: 'text-blue-600' },
  { rank: '3. X MIPA 1', note: 'Ketuntasan KKM 97,2%', score: '86,9', tone: 'text-blue-600' },
]

const filteredSubjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return subjects.filter((item) => {
    const matchStatus = activeFilter.value === 'all' || item.status === activeFilter.value
    const matchText = !q || `${item.name} ${item.coordinator}`.toLowerCase().includes(q)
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
        <h1 class="font-headline text-xl font-semibold text-slate-900">Ringkasan Capaian Nilai Akademik</h1>
        <p class="text-xs text-slate-500">Evaluasi Ketuntasan KKM &amp; Distribusi Nilai • Semester Ganjil TA 2026/2027</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select
          v-model="selectedLevel"
          aria-label="Filter Tingkat"
          class="hidden sm:block rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        >
          <option>Semua Tingkat</option>
          <option>Kelas X</option>
          <option>Kelas XI</option>
          <option>Kelas XII</option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="showToast(`Laporan analisis capaian nilai (${selectedLevel}) siap diunduh.`)"
        >
          Ekspor Analisis
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan KPI Capaian Nilai" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Rata-rata Nilai Sekolah</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">84,6</span>
        <span class="text-xs text-green-800">+1,2 poin vs UTS</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Ketuntasan KKM (≥ 75)</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">93,6%</span>
        <span class="text-xs text-slate-500">1.337 siswa tuntas</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Predikat A (≥ 90)</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">28,5%</span>
        <span class="text-xs text-blue-800">407 siswa berprestasi</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Perlu Remedial (&lt; 75)</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">6,4%</span>
        <span class="text-xs text-amber-800">91 siswa dalam bimbingan</span>
      </article>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-base text-slate-900">Rata-rata Capaian per Tingkat</h2>
            <p class="text-xs text-slate-500">Perbandingan nilai akhir seluruh mata pelajaran terhadap KKM 75,0</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 font-mono text-xs">KKM 75</span>
        </div>
        <div class="flex flex-col gap-3.5">
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas X (Kurikulum Merdeka)</span>
              <span class="font-mono text-blue-600 font-semibold tabular-nums">83,8</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full" style="width: 83.8%" />
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas XI (Fase F)</span>
              <span class="font-mono text-blue-600 font-semibold tabular-nums">84,5</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full" style="width: 84.5%" />
            </div>
          </div>
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-slate-900">Kelas XII (Persiapan Ujian Akhir)</span>
              <span class="font-mono text-green-700 font-semibold tabular-nums">85,6</span>
            </div>
            <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div class="h-full bg-green-700 rounded-full" style="width: 85.6%" />
            </div>
          </div>
        </div>
      </article>

      <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-base text-slate-900">Rombel Capaian Tertinggi</h2>
          <span class="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">Top 3</span>
        </div>
        <div class="divide-y divide-slate-200">
          <div v-for="cls in topClasses" :key="cls.rank" class="py-2.5 flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-slate-900">{{ cls.rank }}</p>
              <p class="text-xs text-slate-500">{{ cls.note }}</p>
            </div>
            <span class="font-mono text-xs font-semibold tabular-nums" :class="cls.tone">{{ cls.score }}</span>
          </div>
        </div>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: 'Semua Mapel (5)' },
            { key: 'optimal', label: 'Tuntas ≥ 95% (3)' },
            { key: 'attention', label: 'Perlu Pengayaan (2)' },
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
        placeholder="Cari mata pelajaran atau guru..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      >
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Mata Pelajaran</th>
              <th class="px-4 py-3">Koordinator Mapel</th>
              <th class="px-4 py-3 text-center">Rata-rata</th>
              <th class="px-4 py-3 text-center">Ketuntasan KKM</th>
              <th class="px-4 py-3 text-center">Di Bawah KKM</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="item in filteredSubjects" :key="item.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5 font-medium text-slate-900">{{ item.name }}</td>
              <td class="px-4 py-3.5 text-slate-500">{{ item.coordinator }}</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ item.avg }}</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ item.passRate }}</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="item.status === 'attention' ? 'text-amber-700 font-semibold' : 'text-slate-700'">{{ item.belowKkm }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="item.status === 'optimal' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ item.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="showToast(`Rincian nilai ${item.name} dibuka.`)"
                >
                  Detail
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
