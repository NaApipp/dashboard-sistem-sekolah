<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Rapor Digital &amp; Leger Nilai
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Validasi leger per rombel, cetak rapor PDF massal, dan publikasi ke portal siswa.
        </p>
      </div>
      <button
        type="button"
        @click="printBatchLeger"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer self-start sm:self-center shrink-0 transition-colors"
      >
        <Printer class="w-4 h-4" aria-hidden="true" />
        <span>Cetak Leger Rombel</span>
      </button>
    </div>

    <!-- Filter Status -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="statusFilter = 'all'"
          :class="statusFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Semua ({{ rows.length }})
        </button>
        <button
          type="button"
          @click="statusFilter = 'Siap Terbit'"
          :class="statusFilter === 'Siap Terbit' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Siap Terbit
        </button>
        <button
          type="button"
          @click="statusFilter = 'Menunggu Nilai'"
          :class="statusFilter === 'Menunggu Nilai' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Menunggu Nilai
        </button>
      </div>
      <span class="font-label text-label-sm text-text-secondary tabular-nums">
        {{ readyCount }} dari {{ rows.length }} rombel siap terbit
      </span>
    </section>

    <!-- Tabel Rapor & Leger -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Jumlah Siswa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelengkapan Nilai</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Rapor</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="row in filteredRows"
              :key="row.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ row.kelas }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ row.waliKelas }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.jumlahSiswa }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.kelengkapan }}%</td>
              <td class="px-4 py-3">
                <span
                  :class="row.status === 'Siap Terbit' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="printRowLeger(row)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Cetak Leger
                </button>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada rombel pada status yang dipilih.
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
import { Printer, CheckCircle2 } from 'lucide-vue-next'

const statusFilter = ref('all') // 'all' | 'Siap Terbit' | 'Menunggu Nilai'

const rows = ref([
  { id: 1, kelas: 'X IPA 1', waliKelas: 'Ahmad Fauzi, M.Pd', jumlahSiswa: 36, kelengkapan: 100, status: 'Siap Terbit' },
  { id: 2, kelas: 'XI IPA 2', waliKelas: 'Ratna Dewi, S.Pd', jumlahSiswa: 35, kelengkapan: 100, status: 'Siap Terbit' },
  { id: 3, kelas: 'XII IPS 1', waliKelas: 'Hendra Gunawan, S.E', jumlahSiswa: 34, kelengkapan: 82, status: 'Menunggu Nilai' },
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

const filteredRows = computed(() => {
  if (statusFilter.value === 'all') return rows.value
  return rows.value.filter((r) => r.status === statusFilter.value)
})

const readyCount = computed(() => rows.value.filter((r) => r.status === 'Siap Terbit').length)

const printBatchLeger = () => {
  showToast('Leger nilai berhasil disiapkan untuk cetak.')
}

const printRowLeger = (row) => {
  showToast(`Leger kelas ${row.kelas} disiapkan untuk cetak.`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>