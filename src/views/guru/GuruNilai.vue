<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Input Penilaian & Nilai Siswa</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Endpoint: POST /grades</span>
    </div>

    <div class="bg-surface p-6 rounded-xl border border-border space-y-4">
      <div class="flex justify-between items-center">
        <p class="text-body-md text-text-secondary">Kelola nilai akademik siswa sesuai kontrak API.</p>
        <button @click="submitGrade" class="px-4 py-2 bg-primary text-on-primary rounded-lg font-label text-label-md">Input Nilai Baru</button>
      </div>

      <div v-if="loading" class="text-text-secondary">Memuat data nilai...</div>
      <div v-else-if="error" class="text-error">{{ error }}</div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border text-label-sm text-text-secondary uppercase">
              <th class="p-3">ID Siswa</th>
              <th class="p-3">Mata Pelajaran</th>
              <th class="p-3">Nilai</th>
              <th class="p-3">Keterangan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-body-md">
            <tr v-for="(item, idx) in grades" :key="idx" class="hover:bg-surface-subtle/50">
              <td class="p-3 font-mono">{{ item.studentId || '-' }}</td>
              <td class="p-3">{{ item.subjectId || item.subjectName || '-' }}</td>
              <td class="p-3 font-bold text-primary">{{ item.score || item.nilai || '-' }}</td>
              <td class="p-3">{{ item.notes || '-' }}</td>
            </tr>
            <tr v-if="grades.length === 0">
              <td colspan="4" class="p-6 text-center text-text-secondary">Belum ada nilai tercatat.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getGrades, createGrade } from '../../services/api/grade'

const grades = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getGrades()
    grades.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat nilai.'
  } finally {
    loading.value = false
  }
})

async function submitGrade() {
  const studentId = prompt('Masukkan ID Siswa:')
  const subjectId = prompt('Masukkan ID Mata Pelajaran / Mapel:')
  const score = prompt('Masukkan Nilai (angka):')
  if (!studentId || !score) return
  try {
    await createGrade({ studentId, subjectId, score: Number(score) })
    alert('Nilai berhasil disimpan.')
    const res = await getGrades()
    grades.value = res.data || res.items || res || []
  } catch (err) {
    alert('Gagal menyimpan nilai: ' + err.message)
  }
}
</script>
