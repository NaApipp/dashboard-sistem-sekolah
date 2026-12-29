<script setup>
import { computed, ref } from 'vue'

const levelFilter = ref('Semua Tingkat')
const statusFilter = ref('Semua Status')
const allApproved = ref(false)
const signedCount = ref(38)
const pendingCount = ref(4)

const rows = ref([
  { id: 1, classroom: 'XI IPA 2', level: 'Kelas XI', homeroom: 'Ratna Dewi, S.Pd', submissions: '12 / 12 Final', submissionsOk: true, notes: 'Lengkap (34 Siswa)', notesOk: true, status: 'ready', tteText: '' },
  { id: 2, classroom: 'XII IPA 1', level: 'Kelas XII', homeroom: 'Drs. Hendra Wijaya', submissions: '14 / 14 Final', submissionsOk: true, notes: 'Lengkap (32 Siswa)', notesOk: true, status: 'ready', tteText: '' },
  { id: 3, classroom: 'X IPA 3', level: 'Kelas X', homeroom: 'Siti Aminah, S.Pd', submissions: '11 / 12 Final', submissionsOk: false, notes: '1 Mapel Draf', notesOk: false, status: 'waiting', tteText: '' },
  { id: 4, classroom: 'XI IPS 1', level: 'Kelas XI', homeroom: 'Dewi Kartika, S.Pd', submissions: '12 / 12 Final', submissionsOk: true, notes: 'Lengkap (35 Siswa)', notesOk: true, status: 'signed', tteText: 'TTE • 22 Des 09:14' },
])

const filteredRows = computed(() =>
  rows.value.filter((row) => {
    const matchLevel = levelFilter.value === 'Semua Tingkat' || row.level === levelFilter.value
    const matchStatus =
      statusFilter.value === 'Semua Status' ||
      (statusFilter.value === 'Sudah Disahkan' && row.status === 'signed') ||
      (statusFilter.value === 'Menunggu Pengesahan' && row.status !== 'signed')
    return matchLevel && matchStatus
  }),
)

function signRow(row) {
  if (row.status === 'signed') return
  row.status = 'signed'
  row.tteText = 'TTE • Baru saja ✓'
  signedCount.value += 1
  pendingCount.value = Math.max(0, pendingCount.value - 1)
}

function remindWali(row) {
  row.tteText = 'Pengingat Terkirim ✓'
}

function approveAllReady() {
  rows.value.forEach((row) => {
    if (row.status === 'ready') signRow(row)
  })
  allApproved.value = true
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Validasi &amp; Pengesahan E-Rapor</h1>
        <p class="text-xs text-slate-500">Semester Ganjil TA 2026/2027 • Kurikulum Merdeka</p>
      </div>
      <div class="flex items-center gap-2.5">
        <span class="hidden sm:inline-flex px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">Batas Terbit: 27 Des 2026</span>
        <button
          type="button"
          class="px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm cursor-pointer"
          :class="allApproved ? 'bg-green-700' : 'bg-blue-600 hover:bg-blue-700'"
          @click="approveAllReady"
        >
          {{ allApproved ? 'Semua Kelas Siap Telah Disahkan ✓' : 'Sahkan Semua Kelas Siap (38)' }}
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan Validasi Rapor" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Rombongan Belajar</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">42 Kelas</span>
        <span class="text-xs text-slate-500">1.428 Siswa Aktif</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Sudah Disahkan (TTE)</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ signedCount }} Kelas</span>
        <span class="text-xs text-green-800">90,5% Siap Cetak</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Menunggu Pengesahan</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ pendingCount }} Kelas</span>
        <span class="text-xs text-amber-800">2 Siap • 2 Menunggu Wali</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Status Publikasi Siswa</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">Terjadwal</span>
        <span class="text-xs text-slate-500">Otomatis 27 Des 08:00</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-semibold text-base text-slate-900">Antrean Pengesahan E-Rapor Per Kelas</h2>
          <p class="text-xs text-slate-500">Periksa kelengkapan setoran nilai mapel dan catatan wali kelas sebelum membubuhkan pengesahan digital.</p>
        </div>
        <div class="flex items-center gap-2">
          <select v-model="levelFilter" aria-label="Filter Tingkat" class="rounded-lg border border-slate-200 text-xs font-medium py-1.5">
            <option>Semua Tingkat</option>
            <option>Kelas X</option>
            <option>Kelas XI</option>
            <option>Kelas XII</option>
          </select>
          <select v-model="statusFilter" aria-label="Filter Status" class="rounded-lg border border-slate-200 text-xs font-medium py-1.5">
            <option>Semua Status</option>
            <option>Menunggu Pengesahan</option>
            <option>Sudah Disahkan</option>
          </select>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="py-3 px-4">Kelas</th>
              <th class="py-3 px-4">Wali Kelas</th>
              <th class="py-3 px-4">Setoran Nilai Mapel</th>
              <th class="py-3 px-4">Catatan &amp; Absensi</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="row in filteredRows" :key="row.id" class="hover:bg-slate-50">
              <td class="py-3.5 px-4 font-semibold text-slate-900">{{ row.classroom }}</td>
              <td class="py-3.5 px-4">{{ row.homeroom }}</td>
              <td class="py-3.5 px-4">
                <span class="font-mono text-xs" :class="row.submissionsOk ? 'text-green-800' : 'text-amber-800'">{{ row.submissions }}</span>
              </td>
              <td class="py-3.5 px-4">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-medium" :class="row.notesOk ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'">{{ row.notes }}</span>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="px-2.5 py-1 rounded-full text-xs font-medium"
                  :class="row.status === 'signed' ? 'bg-green-100 text-green-800' : row.status === 'ready' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'"
                >
                  {{ row.status === 'signed' ? 'Disahkan' : row.status === 'ready' ? 'Siap Disahkan' : 'Menunggu Wali' }}
                </span>
              </td>
              <td class="py-3.5 px-4 text-right">
                <span v-if="row.status === 'signed'" class="font-mono text-xs text-green-800">{{ row.tteText }}</span>
                <button
                  v-else-if="row.status === 'ready'"
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer"
                  @click="signRow(row)"
                >
                  Sahkan &amp; TTE
                </button>
                <span v-else-if="row.tteText" class="px-3 py-1.5 rounded-lg bg-green-100 text-green-800 text-xs font-medium">{{ row.tteText }}</span>
                <button
                  v-else
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium hover:bg-slate-200 cursor-pointer"
                  @click="remindWali(row)"
                >
                  Ingatkan Wali
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
