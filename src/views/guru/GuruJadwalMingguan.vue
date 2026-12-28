<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-title-lg font-headline text-text-primary">Jadwal Mengajar Mingguan</h1>
        <p class="text-body-sm text-text-secondary">Jadwal Mengajar & TA 2026/2027</p>
      </div>
      <div class="flex items-center gap-2.5">
        <span class="px-3 py-1.5 rounded-lg bg-primary-soft text-on-primary-soft font-label text-label-sm">{{ totalJp }} JP / Minggu</span>
        <router-link :to="`/${route.params.schoolSlug}/guru/absensi`" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-md shadow-sm">
          Input Absensi Hari Ini
        </router-link>
      </div>
    </div>

    <!-- Weekly Grid -->
    <div v-if="loading" class="p-8 text-center text-text-secondary bg-surface rounded-xl border border-border">Memuat jadwal...</div>
    <div v-else-if="error" class="p-8 text-center text-error bg-surface rounded-xl border border-border">{{ error }}</div>
    <div v-else class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div v-for="(day, idx) in days" :key="idx" class="bg-surface border rounded-xl p-4 shadow-sm flex flex-col gap-3" :class="day.isToday ? 'border-2 border-primary' : 'border-border'">
        <div class="flex items-center justify-between pb-2 border-b border-border">
          <h2 class="text-title-md font-headline" :class="day.isToday ? 'text-primary' : 'text-text-primary'">{{ day.name }}</h2>
          <span class="font-mono text-xs" :class="day.isToday ? 'text-primary font-bold' : 'text-text-secondary'">{{ day.jp }} JP</span>
        </div>
        <div class="space-y-3">
          <div v-for="(sch, sIdx) in day.schedules" :key="sIdx" class="p-3 rounded-lg border flex flex-col gap-1.5" :class="sch.statusClass || 'bg-surface-subtle border-border text-text-secondary'">
                        <span class="font-mono text-xs">{{ sch.time || sch.jam || (sch.startTime ? `${sch.startTime} – ${sch.endTime}` : '-') }}</span>
            <p class="font-label text-label-md text-text-primary">{{ sch.class?.name || sch.className || '-' }}</p>
            <p class="text-body-sm">{{ sch.subject?.name || sch.subjectName || '-' }} • {{ sch.room?.name || sch.room || '-' }}</p>
          </div>
          <div v-if="day.schedules.length === 0" class="py-4 text-center text-text-secondary text-sm">Tidak ada jadwal</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getSchedules } from '../../services/api/schedule'

const route = useRoute()
const loading = ref(true)
const error = ref('')
const rawSchedules = ref([])

const days = computed(() => {
  const dayNames = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
  const todayName = new Date().toLocaleDateString('id-ID', { weekday: 'long' })

  return dayNames.map(name => {
    const matched = rawSchedules.value.filter(s => (s.day || s.hari || '').toLowerCase() === name.toLowerCase())
    return {
      name,
      jp: matched.reduce((acc, cur) => acc + (Number(cur.jp) || 2), 0),
      isToday: todayName.toLowerCase() === name.toLowerCase(),
      schedules: matched
    }
  })
})

const totalJp = computed(() => days.value.reduce((acc, d) => acc + d.jp, 0))

onMounted(async () => {
  try {
    const res = await getSchedules()
    rawSchedules.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal dari API /schedules.'
  } finally {
    loading.value = false
  }
})
</script>
