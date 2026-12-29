<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Monitoring Input Nilai Guru
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Progres pengisian nilai sumatif, tugas, dan UAS oleh guru mata pelajaran.
        </p>
      </div>
      <div class="flex items-center gap-2 self-start sm:self-center shrink-0">
        <span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-surface-subtle border border-border font-label text-label-sm text-text-primary">
          <Clock class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span>Batas: 30 Des 2026</span>
        </span>
        <button
          type="button"
          @click="sendReminder"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer transition-colors"
        >
          <BellRing class="w-4 h-4" aria-hidden="true" />
          <span>Kirim Pengingat ke Guru</span>
        </button>
      </div>
    </div>

    <!-- KPI Ringkasan -->
    <section class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Total Paket Penilaian</p>
        <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">168</p>
        <span class="text-label-sm text-text-secondary">42 Rombel • Semester Ganjil</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Sudah Finalisasi</p>
        <p class="font-headline text-headline-md text-success tabular-nums mt-1">142 (84,5%)</p>
        <span class="text-label-sm text-success">Siap masuk leger rapor</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Menunggu Input</p>
        <p class="font-headline text-headline-md text-warning tabular-nums mt-1">{{ pendingCount }}</p>
        <span class="text-label-sm text-warning">Jatuh tempo 2 hari lagi</span>
      </div>
    </section>

    <!-- Filter & Pencarian -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="statusFilter = 'all'"
          :class="statusFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Semua ({{ items.length }})
        </button>
        <button
          type="button"
          @click="statusFilter = 'Final'"
          :class="statusFilter === 'Final' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Final
        </button>
        <button
          type="button"
          @click="statusFilter = 'Draf'"
          :class="statusFilter === 'Draf' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Draf
        </button>
      </div>
      <div class="relative w-full sm:w-64">
        <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari mapel, guru, rombel..."
          class="w-full pl-9 pr-3 py-1.5 rounded-lg border-border bg-background font-body text-body-sm text-text-primary"
        >
      </div>
    </section>

    <!-- Tabel Progres Penilaian -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Guru Pengampu</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Rombel</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Progres</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="row in filteredItems"
              :key="row.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ row.mapel }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ row.guru }}</td>
              <td class="px-4 py-3 font-label text-label-sm">{{ row.rombel }}</td>
              <td class="px-4 py-3 tabular-nums">{{ row.progres }}%</td>
              <td class="px-4 py-3">
                <span
                  :class="row.status === 'Final' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ row.status }}
                </span>
              </td>
            </tr>
            <tr v-if="filteredItems.length === 0">
              <td colspan="5" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada data penilaian yang sesuai dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Toast Notifikasi -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { BellRing, Clock, Search, CheckCircle2 } from 'lucide-vue-next'

const statusFilter = ref('all') // 'all' | 'Final' | 'Draf'
const searchQuery = ref('')
const pendingCount = ref(26)

const items = ref([
  { id: 1, mapel: 'Matematika Wajib', guru: 'Ratna Dewi, S.Pd', rombel: 'XI IPA 2', progres: 100, status: 'Final' },
  { id: 2, mapel: 'Bahasa Indonesia', guru: 'Ahmad Fauzi, M.Pd', rombel: 'X IPA 1', progres: 100, status: 'Final' },
  { id: 3, mapel: 'Ekonomi & Akuntansi', guru: 'Hendra Gunawan, S.E', rombel: 'XII IPS 1', progres: 68, status: 'Draf' },
])

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return items.value.filter((item) => {
    const matchStatus = statusFilter.value === 'all' || item.status === statusFilter.value
    const matchQuery =
      !q ||
      item.mapel.toLowerCase().includes(q) ||
      item.guru.toLowerCase().includes(q) ||
      item.rombel.toLowerCase().includes(q)
    return matchStatus && matchQuery
  })
})

const sendReminder = () => {
  showToast(`Pengingat input nilai dikirim ke ${pendingCount.value} guru.`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>