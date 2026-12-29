<script setup>
import { computed, ref } from 'vue'

const selectedAudience = ref('Semua Target')
const activeFilter = ref('all')
const searchQuery = ref('')
const toastMessage = ref('')
const detailItem = ref(null)
let toastTimer = null

const announcements = ref([
  {
    id: 1,
    title: 'Jadwal Pembagian E-Rapor Semester Ganjil 2026/2027',
    author: 'Kurikulum & Tata Usaha',
    audience: 'Orang Tua & Siswa',
    publishedAt: '26 Des 2026, 08:30',
    reads: '1.294 / 1.428',
    status: 'published',
    statusLabel: 'Tayang',
    summary: 'Pengambilan rapor digital dan sesi konsultasi wali kelas dijadwalkan mulai 27 Desember 2026 pukul 08:00 WIB.',
    approved: true,
  },
  {
    id: 2,
    title: 'Batas Akhir Finalisasi Nilai & Catatan Wali Kelas',
    author: 'Wakasek Kurikulum',
    audience: 'Guru & Wali Kelas',
    publishedAt: '24 Des 2026, 14:10',
    reads: '71 / 78',
    status: 'published',
    statusLabel: 'Tayang',
    summary: 'Seluruh koordinator mata pelajaran diminta menyelesaikan unggah nilai dan remedial sebelum pengesahan TTE Kepala Sekolah.',
    approved: true,
  },
  {
    id: 3,
    title: 'Edaran Libur Akhir Tahun & Kegiatan Ekstrakurikuler',
    author: 'Kesiswaan',
    audience: 'Semua Target',
    publishedAt: 'Draf • 27 Des 2026',
    reads: '—',
    status: 'pending',
    statusLabel: 'Menunggu Persetujuan',
    summary: 'Penyesuaian jadwal latihan OSN dan paskibra selama masa libur semester ganjil.',
    approved: false,
  },
  {
    id: 4,
    title: 'Pemberitahuan Pemeliharaan Portal Absensi Harian',
    author: 'Admin TI Sekolah',
    audience: 'Guru & Wali Kelas',
    publishedAt: '20 Des 2026, 16:00',
    reads: '78 / 78',
    status: 'archived',
    statusLabel: 'Arsip',
    summary: 'Pemeliharaan rutin database sinkronisasi absensi sudah selesai dan berjalan normal.',
    approved: true,
  },
])

const counts = computed(() => ({
  all: announcements.value.length,
  published: announcements.value.filter((a) => a.status === 'published').length,
  pending: announcements.value.filter((a) => a.status === 'pending').length,
  archived: announcements.value.filter((a) => a.status === 'archived').length,
}))

const filteredAnnouncements = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return announcements.value.filter((item) => {
    const matchStatus = activeFilter.value === 'all' || item.status === activeFilter.value
    const matchAudience = selectedAudience.value === 'Semua Target' || item.audience === selectedAudience.value
    const matchText = !q || `${item.title} ${item.author} ${item.audience}`.toLowerCase().includes(q)
    return matchStatus && matchAudience && matchText
  })
})

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2600)
}

function approveAnnouncement(item) {
  item.status = 'published'
  item.statusLabel = 'Tayang'
  item.approved = true
  item.publishedAt = 'Baru saja disahkan'
  item.reads = '0 / 1.428'
  showToast(`Pengumuman "${item.title}" disetujui & ditayangkan.`)
}
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Pengumuman Sekolah</h1>
        <p class="text-xs text-slate-500">Pengawasan Informasi Resmi &amp; Persetujuan Edaran • Semester Ganjil TA 2026/2027</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select
          v-model="selectedAudience"
          aria-label="Filter Target Audiens"
          class="hidden sm:block rounded-lg border border-slate-200 bg-slate-50 text-sm py-1.5 px-3"
        >
          <option>Semua Target</option>
          <option>Guru &amp; Wali Kelas</option>
          <option>Orang Tua &amp; Siswa</option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="showToast('Log distribusi pengumuman (CSV) siap diunduh.')"
        >
          Ekspor Log
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan KPI Pengumuman" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Pengumuman</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.all + 20 }}</span>
        <span class="text-xs text-slate-500">Semester Ganjil 2026/2027</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Sedang Tayang</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ counts.published }}</span>
        <span class="text-xs text-green-800">Aktif di portal warga sekolah</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Menunggu Persetujuan</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ counts.pending }}</span>
        <span class="text-xs text-amber-800">Perlu tinjauan Kepala Sekolah</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Tingkat Keterbacaan</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">90,6%</span>
        <span class="text-xs text-slate-500">Rata-rata 24 jam pertama</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: `Semua (${counts.all})` },
            { key: 'published', label: `Tayang (${counts.published})` },
            { key: 'pending', label: `Menunggu (${counts.pending})` },
            { key: 'archived', label: `Arsip (${counts.archived})` },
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
        placeholder="Cari judul, pengirim, atau target..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      >
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Judul &amp; Pengirim</th>
              <th class="px-4 py-3">Target</th>
              <th class="px-4 py-3">Waktu</th>
              <th class="px-4 py-3 text-center">Dibaca</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="item in filteredAnnouncements" :key="item.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ item.title }}</p>
                <p class="text-xs text-slate-500">{{ item.author }}</p>
              </td>
              <td class="px-4 py-3.5 text-xs text-slate-600">{{ item.audience }}</td>
              <td class="px-4 py-3.5 text-xs text-slate-500 tabular-nums">{{ item.publishedAt }}</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ item.reads }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="item.status === 'published' ? 'bg-green-100 text-green-800' : item.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'"
                >
                  {{ item.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right whitespace-nowrap space-x-2">
                <button
                  v-if="item.status === 'pending'"
                  type="button"
                  class="px-2.5 py-1 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer"
                  @click="approveAnnouncement(item)"
                >
                  Setujui
                </button>
                <button
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="detailItem = item"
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
      v-if="detailItem"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailItem = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 class="font-semibold text-slate-900">{{ detailItem.title }}</h2>
            <p class="text-xs text-slate-500">{{ detailItem.author }} • {{ detailItem.audience }}</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailItem = null">Tutup</button>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">{{ detailItem.summary }}</p>
      </div>
    </div>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
