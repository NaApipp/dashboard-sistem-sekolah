<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
      <h2 class="text-headline-md font-headline text-text-primary">Pengumuman Sekolah</h2>
      <p class="text-body-md text-text-secondary">Informasi penting dan pengumuman terbaru untuk siswa.</p>
      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat pengumuman...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
      <div v-else class="space-y-4">
        <div v-for="(ann, idx) in announcements" :key="idx" class="p-4 rounded-xl bg-surface-subtle border border-border space-y-2">
          <h3 class="font-bold text-title-md text-text-primary">{{ ann.title || ann.judul || 'Pengumuman' }}</h3>
          <p class="text-body-md text-text-secondary">{{ ann.content || ann.isi || '-' }}</p>
          <span class="text-xs text-text-muted font-mono">{{ ann.date || ann.tanggal || 'Terbaru' }}</span>
        </div>
        <div v-if="announcements.length === 0" class="py-8 text-center text-text-secondary">Belum ada data pengumuman</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getStudentPortal } from '../../services/api/siswaPortal'

const announcements = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    const data = res.data || res
    announcements.value = data.announcements || data.pengumuman || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat pengumuman.'
  } finally {
    loading.value = false
  }
})
</script>
