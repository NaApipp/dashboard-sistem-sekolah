<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const selectedSemester = ref('Semester Ganjil TA 2026/2027')
const toastMessage = ref('')
let toastTimer = null

const kpis = [
  { label: 'Total Siswa Aktif', value: '1.428', note: '42 rombel • 96,2% hadir bulan ini', tone: 'text-slate-900' },
  { label: 'Rata-rata Nilai Sekolah', value: '84,6', note: '93,6% tuntas KKM (≥ 75)', tone: 'text-blue-600' },
  { label: 'E-Rapor Siap / Menunggu', value: '4 Kelas', note: '38 kelas sudah TTE', tone: 'text-amber-700' },
  { label: 'Jurnal Belum Diisi', value: '14 Sesi', note: '114 / 128 sesi lengkap hari ini', tone: 'text-green-700' },
]

const shortcuts = [
  { title: 'Validasi E-Rapor', desc: 'Tinjau setoran nilai & TTE per rombel', to: 'e-rapor', badge: '4' },
  { title: 'Jurnal Mengajar', desc: 'Pantau KBM harian & kirim pengingat', to: 'jurnal-mengajar', badge: '14' },
  { title: 'Kelengkapan Guru', desc: 'Cek kepatuhan absensi, nilai & jurnal', to: 'kelengkapan', badge: '5' },
  { title: 'Monitoring Pengumuman', desc: 'Setujui edaran & cek keterbacaan', to: 'pengumuman', badge: '1' },
  { title: 'Kehadiran', desc: 'Rekap bulanan & siswa alfa tinggi', to: 'kehadiran', badge: null },
  { title: 'Capaian Nilai', desc: 'Distribusi KKM & rombel terbaik', to: 'nilai', badge: null },
]

const actionQueue = ref([
  { id: 1, title: 'Pengesahan E-Rapor XI IPA 2 & XII IPA 1', meta: 'Kurikulum • Batas 27 Des 2026', status: 'Siap TTE', done: false },
  { id: 2, title: 'Pengingat input nilai Ekonomi & Akuntansi', meta: '5 guru < 75% progres', status: 'Perlu aksi', done: false },
  { id: 3, title: 'Persetujuan edaran libur akhir tahun', meta: 'Kesiswaan • Draf menanti', status: 'Menunggu', done: false },
])

const pendingQueueCount = computed(() => actionQueue.value.filter((q) => !q.done).length)

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2600)
}

function markDone(item) {
  item.done = true
  item.status = 'Selesai'
  showToast(`"${item.title}" ditandai selesai.`)
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Dashboard Kepala Sekolah</h1>
        <p class="text-xs text-slate-500">SMA Negeri 1 Nusantara • {{ selectedSemester }}</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select
          v-model="selectedSemester"
          aria-label="Pilih Periode"
          class="hidden sm:block rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        >
          <option>Semester Ganjil TA 2026/2027</option>
          <option>Semester Genap TA 2025/2026</option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="showToast('Ringkasan eksekutif (PDF) siap diunduh.')"
        >
          Ekspor Ringkasan
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan KPI Utama" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article
        v-for="kpi in kpis"
        :key="kpi.label"
        class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1"
      >
        <span class="text-xs font-medium text-slate-500">{{ kpi.label }}</span>
        <span class="text-3xl font-bold tabular-nums" :class="kpi.tone">{{ kpi.value }}</span>
        <span class="text-xs text-slate-500">{{ kpi.note }}</span>
      </article>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-base text-slate-900">Antrean Prioritas Hari Ini</h2>
            <p class="text-xs text-slate-500">Tindak lanjut cepat sebelum penerbitan rapor</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-mono text-xs">
            {{ pendingQueueCount }} aktif
          </span>
        </div>
        <div class="divide-y divide-slate-200">
          <div
            v-for="item in actionQueue"
            :key="item.id"
            class="py-3 flex items-center justify-between gap-3"
          >
            <div class="min-w-0">
              <p class="text-sm font-medium text-slate-900 truncate">{{ item.title }}</p>
              <p class="text-xs text-slate-500">{{ item.meta }}</p>
            </div>
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 cursor-pointer"
              :class="item.done ? 'bg-green-100 text-green-800' : 'bg-blue-600 text-white hover:bg-blue-700'"
              @click="markDone(item)"
            >
              {{ item.done ? 'Selesai ✓' : item.status }}
            </button>
          </div>
        </div>
      </article>

      <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
        <h2 class="font-semibold text-base text-slate-900">Akses Cepat Modul</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <RouterLink
            v-for="sc in shortcuts"
            :key="sc.to"
            :to="sc.to"
            class="p-3 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors flex flex-col gap-1"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-900">{{ sc.title }}</span>
              <span
                v-if="sc.badge"
                class="px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-[11px]"
              >
                {{ sc.badge }}
              </span>
            </div>
            <span class="text-[11px] text-slate-500 leading-snug">{{ sc.desc }}</span>
          </RouterLink>
        </div>
      </article>
    </section>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
