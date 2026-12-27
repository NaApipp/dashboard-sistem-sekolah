<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
      <h2 class="text-headline-md font-headline text-text-primary">Nilai Akademik Siswa</h2>
      <p class="text-body-md text-text-secondary">Daftar nilai mata pelajaran semester aktif.</p>
      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat nilai...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
      <div v-else class="divide-y divide-border">
        <div v-for="(g, idx) in grades" :key="idx" class="py-4 flex items-center justify-between">
          <div>
            <p class="font-bold text-text-primary">{{ g.subject?.name || g.subjectName || g.mapel || 'Mata Pelajaran' }}</p>
            <p class="text-body-sm text-text-secondary">Kategori: {{ g.category || g.kategori || 'Tugas / Ujian' }}</p>
          </div>
          <span class="font-mono text-xl font-bold text-primary">{{ g.score || g.nilai || '-' }}</span>
        </div>
        <div v-if="grades.length === 0" class="py-8 text-center text-text-secondary">Belum ada data nilai</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStudentPortal } from '../../services/api/siswaPortal'

const grades = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    const data = res.data || res
    grades.value = data.grades || data.nilai || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat nilai.'
  } finally {
    loading.value = false
  }
})
</script>
