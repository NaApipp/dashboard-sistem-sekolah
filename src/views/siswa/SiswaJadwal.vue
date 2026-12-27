<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
      <h2 class="text-headline-md font-headline text-text-primary">Jadwal Pelajaran Siswa</h2>
      <p class="text-body-md text-text-secondary">Berikut adalah jadwal pelajaran harian Anda.</p>
      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat jadwal...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
      <div v-else class="divide-y divide-border">
        <div v-for="(sch, idx) in schedules" :key="idx" class="py-4 flex items-center justify-between">
          <div>
            <p class="font-bold text-text-primary">{{ sch.subject?.name || sch.subjectName || sch.mapel || 'Mata Pelajaran' }}</p>
            <p class="text-body-sm text-text-secondary">Guru: {{ sch.teacher?.name || sch.teacherName || sch.guru || '-' }} • Ruang: {{ sch.room || sch.ruangan || 'Kelas' }}</p>
          </div>
          <span class="font-mono text-sm bg-surface-subtle px-3 py-1.5 rounded text-primary font-semibold">{{ sch.startTime || sch.jam || '07:00' }}</span>
        </div>
        <div v-if="schedules.length === 0" class="py-8 text-center text-text-secondary">Belum ada data jadwal pelajaran</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStudentPortal } from '../../services/api/siswaPortal'

const schedules = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    const data = res.data || res
    schedules.value = data.schedules || data.jadwal || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal.'
  } finally {
    loading.value = false
  }
})
</script>
