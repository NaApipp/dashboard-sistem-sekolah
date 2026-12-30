<template>
  <div class="flex flex-col gap-5">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Pengumuman &amp; Info</h1>
        <p class="font-body text-body-sm text-text-secondary">Informasi resmi dari sekolah untuk siswa</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <span
          v-if="unreadTotal > 0"
          class="px-3 py-1 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm"
        >
          {{ unreadTotal }} Baru
        </span>
        <button
          v-if="announcements.length > 0"
          type="button"
          @click="markAll"
          class="px-3.5 py-1.5 rounded-full border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5"
        >
          <CheckCheck class="w-4 h-4 text-primary" />
          <span>Tandai Semua Dibaca</span>
        </button>
      </div>
    </div>

    <!-- Filter Chips & Pencarian -->
    <section class="flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="chip in filterChips"
          :key="chip.key"
          type="button"
          @click="activeFilter = chip.key"
          class="px-3.5 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
          :class="
            activeFilter === chip.key
              ? 'bg-primary text-on-primary shadow-sm'
              : 'bg-surface border border-border text-on-surface-subtle hover:bg-surface-subtle'
          "
        >
          {{ chip.label }}
        </button>
      </div>
      <div class="relative w-full md:w-72">
        <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          v-model="searchQuery"
          @input="onSearchInput"
          type="text"
          placeholder="Cari judul pengumuman..."
          class="w-full pl-9 pr-3 py-1.5 rounded-full border border-border bg-surface font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        />
      </div>
    </section>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-2xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat pengumuman...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-2xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <p class="font-body text-body-sm text-error">{{ error }}</p>
      <button
        type="button"
        @click="fetchAnnouncements"
        class="px-4 py-2 rounded-xl bg-primary text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <!-- Daftar & Pembaca Detail Pengumuman -->
    <section v-else class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Daftar Kiri -->
      <div class="lg:col-span-5 flex flex-col gap-3">
        <article
          v-for="item in filteredAnnouncements"
          :key="item.id"
          @click="selectAnnouncement(item)"
          class="text-left rounded-2xl p-4 shadow-sm flex flex-col gap-2.5 cursor-pointer transition-colors"
          :class="[
            selectedId === item.id
              ? 'border-2 border-primary bg-surface'
              : ctx.isUnread(item.id)
                ? 'border border-primary/50 bg-primary-soft/20 hover:border-primary'
                : 'border border-border bg-surface hover:border-border-strong',
          ]"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
              :class="ctx.isUnread(item.id) ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-subtle text-on-surface-subtle'"
            >
              {{ formatTargetRoles(item.targetRoles) }}{{ ctx.isUnread(item.id) ? ' • Baru' : '' }}
            </span>
            <span class="font-mono text-mono-sm text-text-secondary whitespace-nowrap">
              {{ formatShortDate(item.publishedAt || item.createdAt) }}
            </span>
          </div>
          <h2 class="font-headline text-title-md text-text-primary">{{ item.title }}</h2>
          <p class="font-body text-body-sm text-text-secondary line-clamp-2">{{ item.content }}</p>
          <div v-if="ctx.isUnread(item.id)" class="pt-1">
            <button
              type="button"
              @click.stop="ctx.markRead(item.id)"
              class="px-3.5 py-1 rounded-full bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer transition-colors"
            >
              Tandai Sudah Dibaca
            </button>
          </div>
        </article>

        <div
          v-if="filteredAnnouncements.length === 0"
          class="bg-surface border border-dashed border-border rounded-2xl p-8 text-center font-body text-body-sm text-text-secondary"
        >
          Belum ada pengumuman yang sesuai dengan filter atau pencarian.
        </div>
      </div>

      <!-- Panel Detail Kanan -->
      <article
        v-if="selectedAnnouncement"
        class="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 md:p-6 shadow-sm flex flex-col gap-4 lg:sticky lg:top-20"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
          <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
            {{ formatTargetRoles(selectedAnnouncement.targetRoles) }}
          </span>
          <span class="font-mono text-mono-sm text-text-secondary">
            Dipublikasikan: {{ formatFullDate(selectedAnnouncement.publishedAt || selectedAnnouncement.createdAt) }}
          </span>
        </div>

        <h2 class="font-headline text-headline-md text-text-primary">{{ selectedAnnouncement.title }}</h2>

        <div class="font-body text-body-md text-text-primary whitespace-pre-line leading-relaxed">
          {{ selectedAnnouncement.content }}
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCheck, Search } from 'lucide-vue-next'
import { getStudentAnnouncements } from '../../services/api/siswaPortal'

const route = useRoute()
const ctx = inject('siswaContext')

const announcements = ref([])
const loading = ref(true)
const error = ref('')
const activeFilter = ref('semua')
const searchQuery = ref('')
const selectedId = ref('')
let searchTimer = null

const unreadTotal = computed(() => announcements.value.filter((a) => ctx.isUnread(a.id)).length)

const filterChips = computed(() => [
  { key: 'semua', label: `Semua (${announcements.value.length})` },
  { key: 'student', label: 'Siswa' },
  { key: 'unread', label: `Belum Dibaca (${unreadTotal.value})` },
])

const filteredAnnouncements = computed(() => {
  return announcements.value.filter((item) => {
    if (activeFilter.value === 'unread') return ctx.isUnread(item.id)
    if (activeFilter.value === 'student') {
      return Array.isArray(item.targetRoles) && item.targetRoles.includes('student')
    }
    return true
  })
})

const selectedAnnouncement = computed(() => {
  return (
    filteredAnnouncements.value.find((a) => String(a.id) === String(selectedId.value)) ||
    filteredAnnouncements.value[0] ||
    null
  )
})

function formatTargetRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Semua'
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  return roles.map((r) => map[r] || r).join(', ')
}

function formatShortDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatFullDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function selectAnnouncement(item) {
  selectedId.value = item.id
  ctx.markRead(item.id)
}

function markAll() {
  ctx.markAllRead(announcements.value.map((a) => a.id))
}

function onSearchInput() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchAnnouncements, 300)
}

async function fetchAnnouncements() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 50 }
    if (searchQuery.value.trim()) params.search = searchQuery.value.trim()
    const res = await getStudentAnnouncements(params)
    const list = Array.isArray(res) ? res : res?.data || []
    announcements.value = list
    if (!searchQuery.value.trim()) {
      ctx.announcements.value = list
    }

    const queryId = route.query.id ? String(route.query.id) : ''
    const matched = queryId ? list.find((a) => String(a.id) === queryId) : list[0]
    if (matched) {
      selectedId.value = matched.id
      if (queryId) ctx.markRead(matched.id)
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat pengumuman.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchAnnouncements)

onBeforeUnmount(() => {
  clearTimeout(searchTimer)
})
</script>
