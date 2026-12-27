<template>
  <div class="desktop-only min-h-screen bg-background flex-col">
    <header class="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      <div class="font-display font-bold text-lg text-primary">Portal Publik Jadwal Sekolah — {{ schoolSlug.toUpperCase() }}</div>
      <router-link :to="`/${schoolSlug}/auth/login`" class="text-primary text-label-lg hover:underline">Masuk SIMS</router-link>
    </header>
    <main class="flex-1 p-6 max-w-7xl mx-auto w-full space-y-6">
      <div class="bg-surface p-8 rounded-xl border border-border text-center space-y-3">
        <h2 class="text-headline-md font-display">Jadwal Pelajaran Publik</h2>
        <p class="text-text-secondary">Daftar jadwal pelajaran resmi sekolah.</p>
      </div>

      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat jadwal publik...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error text-center">{{ error }}</div>
      <div v-else class="bg-surface rounded-xl border border-border overflow-hidden">
        <div v-if="schedules.length === 0" class="p-8 text-center text-text-secondary">Belum ada jadwal publik yang tersedia.</div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-label-sm text-text-secondary uppercase">
                <th class="p-4">Hari</th>
                <th class="p-4">Jam</th>
                <th class="p-4">Mata Pelajaran</th>
                <th class="p-4">Kelas</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-body-md">
              <tr v-for="(item, idx) in schedules" :key="idx" class="hover:bg-surface-subtle/50">
                <td class="p-4 font-medium">{{ item.day || '-' }}</td>
                <td class="p-4 font-mono">{{ item.startTime || '-' }} - {{ item.endTime || '-' }}</td>
                <td class="p-4">{{ item.subject?.name || item.subjectName || '-' }}</td>
                <td class="p-4">{{ item.class?.name || item.className || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>

  <div class="mobile-only">
    <PublikJadwalMobile
      v-model:search="search"
      v-model:kelas="kelas"
      v-model:guru="guru"
      v-model:hari="hari"
      :nama-sekolah="schoolSlug.toUpperCase()"
      :kelas-options="kelasOptions"
      :guru-options="guruOptions"
      :items="jadwalTampil"
      :loading="loading"
      :error="error"
    >
      <template #aksi>
        <router-link :to="`/${schoolSlug}/auth/login`">Masuk SIMS</router-link>
      </template>
    </PublikJadwalMobile>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { http } from '../../services/http'
import PublikJadwalMobile from './PublikJadwalMobile.vue'

const route = useRoute()
const schoolSlug = route.params.schoolSlug || 'sma-testing'
const schedules = ref([])
const loading = ref(true)
const error = ref('')

const HARI = {
  senin: 'Senin', monday: 'Senin', selasa: 'Selasa', tuesday: 'Selasa',
  rabu: 'Rabu', wednesday: 'Rabu', kamis: 'Kamis', thursday: 'Kamis',
  jumat: 'Jumat', "jum'at": 'Jumat', friday: 'Jumat', sabtu: 'Sabtu', saturday: 'Sabtu',
}
const namaHari = (v) => HARI[String(v || '').toLowerCase()] || ''
const hariIni = namaHari(new Date().toLocaleDateString('id-ID', { weekday: 'long' }))

const search = ref('')
const kelas = ref('')
const guru = ref('')
const hari = ref(hariIni || 'Senin')

const rows = computed(() => schedules.value.map((item, idx) => ({
  id: item.id ?? idx,
  hari: namaHari(item.day),
  mulai: item.startTime || '',
  waktu: `${item.startTime || '-'} - ${item.endTime || '-'}`,
  mapel: item.subject?.name || item.subjectName || '-',
  kelas: item.class?.name || item.className || '',
  namaGuru: item.teacher?.name || item.teacherName || '',
})))

const opsi = (key) => computed(() =>
  [...new Set(rows.value.map((r) => r[key]).filter(Boolean))]
    .sort()
    .map((v) => ({ value: v, label: v })))
const kelasOptions = opsi('kelas')
const guruOptions = opsi('namaGuru')

const jadwalTampil = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.value
    .filter((r) => r.hari === hari.value)
    .filter((r) => !kelas.value || r.kelas === kelas.value)
    .filter((r) => !guru.value || r.namaGuru === guru.value)
    .filter((r) => !q || `${r.mapel} ${r.kelas} ${r.namaGuru}`.toLowerCase().includes(q))
    .sort((a, b) => a.mulai.localeCompare(b.mulai))
    .map((r) => ({ ...r, guru: [r.kelas, r.namaGuru].filter(Boolean).join(', ') }))
})

onMounted(async () => {
  try {
    const res = await http('/public/schedule')
    const items = res.data || res.items || res || []
    schedules.value = Array.isArray(items) ? items : []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal publik.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.desktop-only { display: flex; }
.mobile-only { display: none; }
@media (max-width: 767px) {
  .desktop-only { display: none; }
  .mobile-only { display: block; }
}
</style>