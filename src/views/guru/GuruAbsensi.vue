<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Absensi Mengajar & Kehadiran Siswa</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Endpoint: POST /attendances</span>
    </div>

    <div class="bg-surface p-6 rounded-xl border border-border space-y-4">
      <p class="text-body-md text-text-secondary">Kelola catatan absensi kelas secara massal sesuai kontrak API.</p>
      
      <div v-if="loading" class="text-text-secondary">Memuat data absensi...</div>
      <div v-else-if="error" class="text-error">{{ error }}</div>
      <div v-else class="space-y-4">
        <div class="p-4 bg-surface-subtle rounded-lg border border-border flex items-center justify-between">
          <div>
            <h4 class="font-bold text-text-primary">Catatan Absensi Terbaru</h4>
            <p class="text-body-sm text-text-secondary">Total data terekam: {{ attendances.length }}</p>
          </div>
          <button @click="submitAttendance" class="px-4 py-2 bg-primary text-on-primary rounded-lg font-label text-label-md">Catat Absensi Massal</button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-label-sm text-text-secondary uppercase">
                <th class="p-3">ID Siswa</th>
                <th class="p-3">Status</th>
                <th class="p-3">Keterangan</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-body-md">
              <tr v-for="(item, idx) in attendances" :key="idx" class="hover:bg-surface-subtle/50">
                <td class="p-3 font-mono">{{ item.studentId || item.id || '-' }}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-success-soft text-on-success-soft">{{ item.status || 'Hadir' }}</span></td>
                <td class="p-3">{{ item.notes || '-' }}</td>
              </tr>
              <tr v-if="attendances.length === 0">
                <td colspan="3" class="p-6 text-center text-text-secondary">Belum ada data absensi tercatat.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAttendances, createAttendance } from '../../services/api/attendance'

const attendances = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getAttendances()
    attendances.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat absensi.'
  } finally {
    loading.value = false
  }
})

async function submitAttendance() {
  const studentId = prompt('Masukkan ID Siswa:')
  const status = prompt('Status (Hadir / Sakit / Izin / Alfa):', 'Hadir')
  if (!studentId) return
  try {
    await createAttendance({ studentId, status })
    alert('Absensi berhasil dicatat.')
    const res = await getAttendances()
    attendances.value = res.data || res.items || res || []
  } catch (err) {
    alert('Gagal mencatat absensi: ' + err.message)
  }
}
</script>
