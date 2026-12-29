<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Rekapitulasi Absensi Sekolah
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Pantau kehadiran harian siswa dan guru di seluruh rombel secara real-time.
        </p>
      </div>
      <button
        type="button"
        @click="exportExcel"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer self-start sm:self-center shrink-0 transition-colors"
      >
        <Download class="w-4 h-4" aria-hidden="true" />
        <span>Ekspor Rekap Excel</span>
      </button>
    </div>

    <!-- Ringkasan KPI -->
    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Kehadiran Siswa Hari Ini</p>
        <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">96,4%</p>
        <span class="text-label-sm text-success">1.377 Hadir dari 1.428</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Sakit / Izin Terkonfirmasi</p>
        <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">39</p>
        <span class="text-label-sm text-text-secondary">27 Sakit • 12 Izin</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Tanpa Keterangan (Alfa)</p>
        <p class="font-headline text-headline-md text-error tabular-nums mt-1">12</p>
        <span class="text-label-sm text-text-secondary">Perlu tindak lanjut wali kelas</span>
      </div>
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <p class="text-label-sm text-text-secondary">Kehadiran Guru</p>
        <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">98,7%</p>
        <span class="text-label-sm text-success">77 Hadir • 1 Dinas Luar</span>
      </div>
    </section>

    <!-- Tabel Status Absensi per Kelas -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-gutter-lg py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 class="font-headline text-title-lg text-text-primary">
          Status Absensi per Kelas Hari Ini
        </h2>
        <input
          v-model="selectedDate"
          type="date"
          aria-label="Tanggal rekap absensi"
          class="rounded-md border-border text-body-sm text-text-primary"
        >
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas / Rombel</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Hadir</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Sakit / Izin</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Alfa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Input</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="row in rows"
              :key="row.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ row.kelas }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ row.waliKelas }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.hadirLabel }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.sakitIzin }}</td>
              <td
                class="px-4 py-3 tabular-nums"
                :class="row.alfa > 0 ? 'text-error font-medium' : 'text-text-primary'"
              >
                {{ row.alfa }}
              </td>
              <td class="px-4 py-3">
                <span
                  :class="row.status === 'Lengkap'
                    ? 'bg-success-soft text-on-success-soft'
                    : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ row.status }}
                </span>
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
import { ref, onBeforeUnmount } from 'vue'
import { Download, CheckCircle2 } from 'lucide-vue-next'

const selectedDate = ref('2026-12-26')

const rows = ref([
  { id: 1, kelas: 'X IPA 1', waliKelas: 'Ahmad Fauzi, M.Pd', hadirLabel: '35 / 36', sakitIzin: 1, alfa: 0, status: 'Lengkap' },
  { id: 2, kelas: 'XI IPA 2', waliKelas: 'Ratna Dewi, S.Pd', hadirLabel: '34 / 35', sakitIzin: 1, alfa: 0, status: 'Lengkap' },
  { id: 3, kelas: 'XII IPS 1', waliKelas: 'Hendra Gunawan, S.E', hadirLabel: '30 / 34', sakitIzin: 2, alfa: 2, status: 'Perlu Konfirmasi' },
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

const exportExcel = () => {
  const year = selectedDate.value?.slice(0, 4) || '2026'
  showToast(`Mengunduh Rekap_Absensi_${year}.xlsx`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>