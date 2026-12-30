<template>
  <div class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Pengumuman Kelas{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Daftar pengumuman sekolah yang ditujukan untuk siswa
        </p>
      </div>
      <span class="px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0">
        Target: Siswa
      </span>
    </div>

    <div class="p-3.5 bg-surface-subtle border border-border rounded-xl flex items-start gap-2.5 font-body text-body-sm text-text-secondary">
      <Info class="w-4 h-4 text-primary shrink-0 mt-0.5" />
      <span>Pada API backend saat ini, pembuatan pengumuman hanya tersedia untuk role Admin Sekolah dan Kepala Sekolah (`POST /announcements`).</span>
    </div>

    <div v-if="loading" class="p-12 text-center bg-surface border border-border rounded-xl text-body-sm text-text-secondary">
      Memuat pengumuman...
    </div>
    <div v-else-if="error" class="p-6 bg-surface border border-error/30 rounded-xl text-body-sm text-error">
      {{ error }}
    </div>
    <section v-else-if="announcements.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
      <article
        v-for="item in announcements"
        :key="item.id"
        class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
            {{ formatRoles(item.targetRoles) }}
          </span>
          <span class="font-mono text-mono-sm text-text-secondary">
            {{ formatDate(item.publishedAt || item.createdAt) }}
          </span>
        </div>
        <h2 class="font-headline text-title-md text-text-primary">{{ item.title }}</h2>
        <p class="font-body text-body-sm text-text-secondary whitespace-pre-line">{{ item.content }}</p>
      </article>
    </section>
    <div v-else class="p-10 text-center bg-surface border border-dashed border-border rounded-xl text-body-sm text-text-secondary">
      Belum ada pengumuman untuk siswa saat ini.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { Info } from 'lucide-vue-next'
import { getAnnouncements } from '../../services/api/announcement'

const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const announcements = ref([])
const loading = ref(true)
const error = ref('')

function formatRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Semua'
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  return roles.map((r) => map[r] || r).join(', ')
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

onMounted(async () => {
  try {
    const res = await getAnnouncements({ targetRole: 'student', limit: 50 })
    announcements.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat pengumuman.'
  } finally {
    loading.value = false
  }
})
</script>
