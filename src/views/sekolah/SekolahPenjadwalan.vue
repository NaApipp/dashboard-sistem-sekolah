<template>
  <div class="space-y-gutter-lg">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
      <div>
        <h2 class="text-headline-md font-headline text-text-primary tracking-tight">Workspace Grid Penjadwalan</h2>
        <p class="text-body-sm text-text-secondary mt-1">Penyusunan jadwal pelajaran, alokasi jam mengajar guru, kode guru, dan publikasi.</p>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <button @click="publishJadwal" class="inline-flex items-center gap-2 px-4 py-2 bg-success text-on-success rounded-md font-label text-label-md hover:bg-success/90 transition-colors shadow-sm">
          <CheckCircle2 class="w-4 h-4" /> Publikasikan Jadwal
        </button>
      </div>
    </div>

    <!-- Status & Tabs -->
    <div class="bg-surface border border-border rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2 text-body-md text-text-primary">
        <Clock class="w-5 h-5 text-primary" />
        <span>Status Publikasi: <strong class="text-primary">{{ statusPublikasi }}</strong></span>
      </div>
      <div class="flex items-center gap-2">
        <button @click="activeTab = 'grid'" :class="activeTab === 'grid' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-text-secondary'" class="px-4 py-2 rounded-md font-label text-label-md transition-colors">Grid Jadwal</button>
        <button @click="activeTab = 'kode'" :class="activeTab === 'kode' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-text-secondary'" class="px-4 py-2 rounded-md font-label text-label-md transition-colors">Kode Guru & Jam</button>
      </div>
    </div>

    <!-- Tab 1: Grid Jadwal -->
    <div v-if="activeTab === 'grid'" class="space-y-gutter-md">
      <div class="bg-surface border border-border rounded-lg p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="text-label-sm text-text-secondary">Pilih Kelas / Rombel:</span>
          <select v-model="selectedKelas" class="bg-background border border-border rounded-md px-3 py-1.5 text-body-md text-text-primary font-medium">
            <option value="XII IPA 1">XII IPA 1</option>
            <option value="XII IPA 2">XII IPA 2</option>
            <option value="XI IPS 1">XI IPS 1</option>
            <option value="X MIPA 3">X MIPA 3</option>
          </select>
        </div>
        <div class="text-body-sm text-text-secondary">Kurikulum Merdeka • TA 2026/2027 Ganjil</div>
      </div>

      <div class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary w-28">Jam / Waktu</th>
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary">Senin</th>
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary">Selasa</th>
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary">Rabu</th>
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary">Kamis</th>
                <th class="px-4 py-3 font-label text-label-sm text-text-secondary">Jumat</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="j in jamList" :key="j.jam" class="hover:bg-surface-subtle/30">
                <td class="px-4 py-4 bg-surface-subtle/50 font-mono text-mono-sm">
                  <div class="font-bold text-text-primary">Jam ke-{{ j.jam }}</div>
                  <div class="text-text-secondary text-xs">{{ j.waktu }}</div>
                </td>
                <td class="px-4 py-4 font-medium text-text-primary border-l border-border">{{ jadwalGrid['Senin'][j.jam] }}</td>
                <td class="px-4 py-4 font-medium text-text-primary border-l border-border">{{ jadwalGrid['Selasa'][j.jam] }}</td>
                <td class="px-4 py-4 font-medium text-text-primary border-l border-border">{{ jadwalGrid['Rabu'][j.jam] }}</td>
                <td class="px-4 py-4 font-medium text-text-primary border-l border-border">{{ jadwalGrid['Kamis'][j.jam] }}</td>
                <td class="px-4 py-4 font-medium text-text-primary border-l border-border">{{ jadwalGrid['Jumat'][j.jam] }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Tab 2: Kode Guru -->
    <div v-else class="space-y-gutter-md">
      <div class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden p-6 space-y-4">
        <h3 class="text-title-lg font-headline text-text-primary">Daftar Kode Guru Pengampu</h3>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-border">
            <thead class="bg-surface-subtle">
              <tr>
                <th class="px-6 py-3 text-left font-label text-label-sm text-text-secondary">Kode</th>
                <th class="px-6 py-3 text-left font-label text-label-sm text-text-secondary">Nama Guru</th>
                <th class="px-6 py-3 text-left font-label text-label-sm text-text-secondary">Bidang Studi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="g in kodeGuru" :key="g.kode">
                <td class="px-6 py-4 font-mono font-bold text-primary">{{ g.kode }}</td>
                <td class="px-6 py-4 font-medium text-text-primary">{{ g.nama }}</td>
                <td class="px-6 py-4 text-text-secondary">{{ g.mapel }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { CalendarRange, Plus, CheckCircle2, Clock } from 'lucide-vue-next'

export default {
  name: 'SekolahPenjadwalan',
  setup() {
    const activeTab = ref('grid')
    const selectedKelas = ref('XII IPA 1')

    const jamList = [
      { jam: 1, waktu: '07:00 - 07:45' },
      { jam: 2, waktu: '07:45 - 08:30' },
      { jam: 3, waktu: '08:30 - 09:15' },
      { jam: 4, waktu: '09:30 - 10:15' },
    ]

    const jadwalGrid = ref({
      'Senin': { 1: 'Matematika Wajib (Drs. Budi)', 2: 'Matematika Wajib (Drs. Budi)', 3: 'Fisika (Siti Rahma, M.Pd)', 4: 'Bahasa Indonesia (Rina, S.Pd)' },
      'Selasa': { 1: 'Kimia (Dr. Hartono)', 2: 'Kimia (Dr. Hartono)', 3: 'Biologi (Dr. Ani)', 4: 'Sejarah (Joko, S.Pd)' },
      'Rabu': { 1: 'Bahasa Inggris (Surya, M.Ed)', 2: 'Bahasa Inggris (Surya, M.Ed)', 3: 'Ekonomi (Dewi, S.E)', 4: 'Geografi (Ahmad, S.Pd)' },
      'Kamis': { 1: 'Seni Budaya (Eko, S.Sn)', 2: 'Seni Budaya (Eko, S.Sn)', 3: 'PJOK (Agus, M.Or)', 4: 'PJOK (Agus, M.Or)' },
      'Jumat': { 1: 'Agama Islam (Drs. H. Muis)', 2: 'Agama Islam (Drs. H. Muis)', 3: 'PKn (Slamet, S.H)', 4: 'PKn (Slamet, S.H)' },
    })

    const kodeGuru = ref([
      { kode: 'BUD', nama: 'Drs. Budi Santoso', mapel: 'Matematika' },
      { kode: 'SIT', nama: 'Siti Rahma, M.Pd', mapel: 'Fisika' },
      { kode: 'HAR', nama: 'Dr. Hartono', mapel: 'Kimia' },
      { kode: 'SUR', nama: 'Surya Pratama, M.Ed', mapel: 'Bahasa Inggris' },
    ])

    const statusPublikasi = ref('Draft (Belum Dipublikasikan ke Portal Siswa)')

    const publishJadwal = () => {
      statusPublikasi.value = 'Aktif & Dipublikasikan ke Portal Siswa'
      alert('Jadwal berhasil dipublikasikan!')
    }

    return {
      activeTab,
      selectedKelas,
      jamList,
      jadwalGrid,
      kodeGuru,
      statusPublikasi,
      publishJadwal
    }
  }
}
</script>
