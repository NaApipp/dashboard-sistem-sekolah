<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Pengumuman Sekolah</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Informasi resmi dari Admin Sekolah &amp; Kepala Sekolah untuk guru
        </p>
      </div>
      <button
        v-if="announcements.length > 0"
        type="button"
        @click="markAll"
        class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5"
      >
        <CheckCheck class="w-4 h-4 text-primary" />
        <span>Tandai Semua Dibaca</span>
      </button>
    </div>

    <!-- Read-only API note -->
    <div class="p-3.5 bg-surface-subtle border border-border rounded-xl flex items-start gap-2.5 font-body text-body-sm text-text-secondary">
      <Info class="w-4 h-4 text-primary shrink-0 mt-0.5" />
      <span>Pada API backend saat ini, pembuatan pengumuman hanya tersedia untuk role Admin Sekolah dan Kepala Sekolah.</span>
    </div>

    <!-- Filter & Pencarian -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row gap-3">
      <div class="relative flex-1">
        <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          v-model="searchQuery"
          @input="onSearch"
          type="search"
          placeholder="Cari judul pengumuman..."
          class="w-full pl-9 pr-3 py-2 rounded-md border border-border bg-background font-body text-body-sm"
        />
      </div>
      <select
        v-model="activeFilter"
        aria-label="Filter status"
        class="rounded-md border border-border bg-background font-body text-body-sm py-2 px-3"
      >
        <option value="all">Semua</option>
        <option value="unread">Belum Dibaca</option>
        <option value="teacher">Target Guru</option>
      </select>
    </section>

    <div v-if="loading" class="p-12 text-center bg-surface border border-border rounded-xl text-body-sm text-text-secondary">
      Memuat pengumuman...
    </div>
    <div v-else-if="error" class="p-6 bg-surface border border-error/30 rounded-xl text-body-sm text-error">
      {{ error }}
    </div>

    <section v-else-if="filteredItems.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
      <article
        v-for="item in filteredItems"
        :key="item.id"
        class="bg-surface rounded-xl p-gutter-md shadow-sm flex flex-col gap-2"
        :class="ctx.isUnread(item.id) ? 'border-2 border-primary' : 'border border-border'"
      >
        <div class="flex items-center justify-between gap-2">
          <span
            class="px-2 py-0.5 rounded-full font-label text-label-sm"
            :class="ctx.isUnread(item.id) ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-subtle text-on-surface-subtle'"
          >
            {{ formatRoles(item.targetRoles) }}{{ ctx.isUnread(item.id) ? ' • Baru' : '' }}
          </span>
          <span class="font-mono text-mono-sm text-text-secondary">
            {{ formatDate(item.publishedAt || item.createdAt) }}
          </span>
        </div>
        <h2 class="font-headline text-title-md text-text-primary">{{ item.title }}</h2>
        <p class="font-body text-body-sm text-text-secondary whitespace-pre-line">{{ item.content }}</p>
        <button
          v-if="ctx.isUnread(item.id)"
          type="button"
          @click="ctx.markRead(item.id); ui.showToast('Pengumuman ditandai sudah dibaca.')"
          class="self-start mt-1 px-3 py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
        >
          Tandai Sudah Dibaca
        </button>
      </article>
    </section>

    <div v-else class="p-10 text-center bg-surface border border-dashed border-border rounded-xl text-body-sm text-text-secondary">
      Tidak ada pengumuman yang sesuai dengan filter.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted, onBeforeUnmount } from 'vue'
import { CheckCheck, Search, Info } from 'lucide-vue-next'
import { getAnnouncements } from '../../services/api/announcement'

const ui = inject('guruUI')
const ctx = inject('guruContext')

const announcements = ref([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')
const activeFilter = ref('all')
let searchTimer = null

const filteredItems = computed(() => {
  return announcements.value.filter((item) => {
    if (activeFilter.value === 'unread') return ctx.isUnread(item.id)
    if (activeFilter.value === 'teacher') {
      return Array.isArray(item.targetRoles) && item.targetRoles.includes('teacher')
    }
    return true
  })
})

function formatRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Sekolah'
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  return roles.map((r) => map[r] || r).join(', ')
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function markAll() {
  ctx.markAllRead(announcements.value.map((a) => a.id))
}

function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchList, 300)
}

async function fetchList() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 50 }
    if (searchQuery.value.trim()) params.search = searchQuery.value.trim()
    const res = await getAnnouncements(params)
    const list = Array.isArray(res) ? res : res?.data || []
    announcements.value = list
    if (!searchQuery.value.trim()) ctx.announcements.value = list
  } catch (err) {
    error.value = err.message || 'Gagal memuat pengumuman.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchList)
onBeforeUnmount(() => clearTimeout(searchTimer))
</script>
