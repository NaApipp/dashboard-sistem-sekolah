<script setup>
import { ref, computed, onMounted } from 'vue'
import MobileShell from '../../components/mobile/MobileShell.vue'
import { http } from '../../services/http'

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const INGGRIS = { monday: 'Senin', tuesday: 'Selasa', wednesday: 'Rabu', thursday: 'Kamis', friday: 'Jumat', saturday: 'Sabtu' }
const namaHari = (v) => {
  const s = String(v || '').toLowerCase()
  return INGGRIS[s] || HARI.find((h) => h.toLowerCase() === s) || ''
}

const hariIni = new Date().toLocaleDateString('id-ID', { weekday: 'long' })
const hari = ref(HARI.includes(hariIni) ? hariIni : 'Senin')
const semua = ref([])
const loading = ref(true)
const error = ref('')

const tampil = computed(() => semua.value
  .filter((j) => namaHari(j.day) === hari.value)
  .sort((a, b) => String(a.startTime).localeCompare(String(b.startTime))))

onMounted(async () => {
  try {
    const res = await http('/schedules')
    const items = res.data || res.items || res
    semua.value = Array.isArray(items) ? items : []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <MobileShell judul="Jadwal mengajar">
    <div class="m-grid" style="grid-template-columns: repeat(6, 1fr)">
      <button v-for="h in HARI" :key="h" type="button" class="m-btn" style="padding: 8px 0"
        :class="{ utama: hari === h }" @click="hari = h">{{ h.slice(0, 3) }}</button>
    </div>

    <p v-if="loading" class="m-sub">Memuat jadwal…</p>
    <p v-else-if="error" class="m-info">{{ error }}</p>
    <p v-else-if="!tampil.length" class="m-sub">Tidak ada jadwal di hari {{ hari }}.</p>

    <article v-for="(j, i) in tampil" :key="j.id || i" class="m-card">
      <strong>{{ j.class?.name || j.className || '-' }}, {{ j.subject?.name || j.subjectName || '-' }}</strong>
      <p class="m-sub">{{ j.startTime }} – {{ j.endTime }}</p>
    </article>
  </MobileShell>
</template>