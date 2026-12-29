<template>
  <div class="min-h-screen bg-background flex flex-col">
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
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { http } from '../../services/http'

const route = useRoute()
const schoolSlug = route.params.schoolSlug || 'sma-testing'
const schedules = ref([])
const loading = ref(true)
const error = ref('')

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
