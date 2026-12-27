<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-headline-md font-headline text-text-primary">Absensi & Pengajuan Izin</h2>
          <p class="text-body-md text-text-secondary">Riwayat kehadiran dan pengajuan izin sakit/keperluan.</p>
        </div>
        <button disabled class="px-4 py-2 rounded-lg bg-surface-subtle text-text-muted border border-border cursor-not-allowed font-label text-label-md">
          Ajukan Izin (Segera hadir)
        </button>
      </div>

      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat absensi...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
      <div v-else class="divide-y divide-border">
        <div v-for="(att, idx) in attendanceHistory" :key="idx" class="py-4 flex items-center justify-between">
          <div>
            <p class="font-bold text-text-primary">Tanggal: {{ att.date || att.tanggal || '-' }}</p>
            <p class="text-body-sm text-text-secondary">Keterangan: {{ att.note || att.keterangan || 'Hadir tepat waktu' }}</p>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-success-soft text-on-success-soft">{{ att.status || 'Hadir' }}</span>
        </div>
        <div v-if="attendanceHistory.length === 0" class="py-8 text-center text-text-secondary">Belum ada data absensi</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStudentPortal } from '../../services/api/siswaPortal'

const attendanceHistory = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    const data = res.data || res
    attendanceHistory.value = data.attendance?.history || data.attendanceHistory || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat absensi.'
  } finally {
    loading.value = false
  }
})
</script>
