<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Jurnal Mengajar Guru</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Endpoint: /journals</span>
    </div>

    <div class="bg-surface p-6 rounded-xl border border-border space-y-4">
      <div class="flex justify-between items-center">
        <p class="text-body-md text-text-secondary">Catatan harian kegiatan pembelajaran mengajar.</p>
        <button @click="submitJournal" class="px-4 py-2 bg-primary text-on-primary rounded-lg font-label text-label-md">Tambah Jurnal</button>
      </div>

      <div v-if="loading" class="text-text-secondary">Memuat jurnal...</div>
      <div v-else-if="error" class="text-error">{{ error }}</div>
      <div v-else class="space-y-4">
        <div v-for="(item, idx) in journals" :key="idx" class="p-4 bg-surface-subtle rounded-lg border border-border space-y-1">
          <div class="flex justify-between items-center text-sm text-text-secondary">
            <span class="font-mono">{{ item.date || item.createdAt || 'Hari ini' }}</span>
            <span class="px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">Kelas {{ item.classId || '-' }}</span>
          </div>
          <h4 class="font-bold text-text-primary text-lg">{{ item.title || item.topic || 'Catatan Mengajar' }}</h4>
          <p class="text-body-md text-text-secondary">{{ item.content || item.description || '-' }}</p>
        </div>
        <div v-if="journals.length === 0" class="p-8 text-center text-text-secondary">Belum ada jurnal mengajar tercatat.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getJournals, createJournal } from '../../services/api/journal'

const journals = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getJournals()
    journals.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jurnal.'
  } finally {
    loading.value = false
  }
})

async function submitJournal() {
  const topic = prompt('Topik / Judul Jurnal:')
  const content = prompt('Isi / Ringkasan Materi:')
  if (!topic) return
  try {
    await createJournal({ topic, content })
    alert('Jurnal berhasil ditambahkan.')
    const res = await getJournals()
    journals.value = res.data || res.items || res || []
  } catch (err) {
    alert('Gagal menambah jurnal: ' + err.message)
  }
}
</script>
