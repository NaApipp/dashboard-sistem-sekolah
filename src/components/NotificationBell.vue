<template>
  <div ref="containerRef" class="relative print:hidden">
    <button
      type="button"
      :aria-label="title"
      :aria-expanded="open"
      @click="toggleOpen"
      class="relative inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle cursor-pointer transition-colors"
    >
      <Bell class="w-5 h-5" aria-hidden="true" />
      <span
        v-if="unreadCount > 0"
        class="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-error text-on-error font-mono text-mono-sm flex items-center justify-center tabular-nums"
      >
        {{ unreadCount > 99 ? '99+' : unreadCount }}
      </span>
    </button>

    <div
      v-if="open"
      class="absolute right-0 top-12 w-80 sm:w-96 bg-surface border border-border rounded-xl shadow-xl overflow-hidden z-50"
    >
      <!-- Header -->
      <div class="px-4 py-3 border-b border-border flex items-center justify-between gap-2 bg-surface-subtle">
        <span class="font-headline text-title-md text-text-primary truncate">
          {{ title }} ({{ unreadCount }})
        </span>
        <div class="flex items-center gap-2 shrink-0">
          <button
            v-if="unreadCount > 0"
            type="button"
            :disabled="markingAll"
            @click="handleMarkAll"
            class="font-label text-label-sm text-primary hover:underline cursor-pointer disabled:opacity-50"
          >
            Tandai Dibaca
          </button>
          <button
            type="button"
            title="Muat ulang"
            aria-label="Muat ulang notifikasi"
            :disabled="loading"
            @click="fetchAll"
            class="p-1 rounded-md text-text-secondary hover:text-text-primary hover:bg-border/40 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="loading ? 'animate-spin' : ''" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="px-4 py-2 border-b border-border flex items-center gap-1.5 bg-surface">
        <button
          type="button"
          @click="setFilter('all')"
          class="px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-colors"
          :class="filterMode === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/50'"
        >
          Semua
        </button>
        <button
          type="button"
          @click="setFilter('unread')"
          class="px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-colors"
          :class="filterMode === 'unread' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/50'"
        >
          Belum Dibaca
        </button>
      </div>

      <!-- Body -->
      <div v-if="loading && items.length === 0" class="p-6 text-center font-body text-body-sm text-text-secondary">
        Memuat notifikasi...
      </div>

      <div v-else-if="error" class="p-5 flex flex-col items-center gap-2 text-center">
        <p class="font-body text-body-sm text-error">{{ error }}</p>
        <button
          type="button"
          @click="fetchAll"
          class="px-3 py-1.5 rounded-md border border-border bg-surface font-label text-label-sm text-text-primary hover:bg-surface-subtle cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>

      <div v-else-if="items.length > 0" class="divide-y divide-border max-h-80 overflow-y-auto">
        <button
          v-for="item in items"
          :key="item.id"
          type="button"
          @click="handleOpenItem(item)"
          class="w-full text-left p-3.5 flex flex-col gap-1 cursor-pointer transition-colors"
          :class="isItemUnread(item) ? 'bg-primary-soft/50 hover:bg-primary-soft' : 'hover:bg-surface-subtle'"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="px-2 py-0.5 rounded-full font-label text-label-sm truncate max-w-[170px]"
              :class="isItemUnread(item) ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle'"
            >
              {{ formatCategory(item) }}
            </span>
            <span class="flex items-center gap-1.5 font-mono text-mono-sm text-text-secondary shrink-0">
              <span v-if="isItemUnread(item)" class="w-2 h-2 rounded-full bg-primary"></span>
              {{ formatShortDate(item.createdAt || item.sentAt || item.updatedAt) }}
            </span>
          </div>
          <p
            class="font-label text-label-md"
            :class="isItemUnread(item) ? 'text-text-primary' : 'text-text-secondary'"
          >
            {{ item.title || 'Notifikasi Baru' }}
          </p>
          <p v-if="getItemMessage(item)" class="font-body text-body-sm text-text-secondary line-clamp-2">
            {{ getItemMessage(item) }}
          </p>
        </button>
      </div>

      <div v-else class="p-6 text-center font-body text-body-sm text-text-secondary">
        {{ filterMode === 'unread' ? 'Tidak ada notifikasi yang belum dibaca.' : emptyText }}
      </div>

      <!-- Footer -->
      <div v-if="fallbackPath" class="p-2.5 border-t border-border bg-surface-subtle text-center">
        <button
          type="button"
          @click="goToFallback"
          class="font-label text-label-sm text-primary hover:underline cursor-pointer"
        >
          {{ footerLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { Bell, RefreshCw } from 'lucide-vue-next'
import { tenantPath } from '../router/tenant'
import {
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsRead,
  markNotificationRead,
} from '../services/api/notifications'

const props = defineProps({
  title: {
    type: String,
    default: 'Notifikasi',
  },
  fallbackPath: {
    type: String,
    default: '',
  },
  footerLabel: {
    type: String,
    default: 'Buka Halaman Pengumuman',
  },
  emptyText: {
    type: String,
    default: 'Belum ada notifikasi terbaru.',
  },
  limit: {
    type: Number,
    default: 20,
  },
})

const emit = defineEmits(['toast', 'unread-change'])

const router = useRouter()
const containerRef = ref(null)
const open = ref(false)
const filterMode = ref('all') // 'all' | 'unread'

const items = ref([])
const unreadCount = ref(0)
const loading = ref(false)
const markingAll = ref(false)
const error = ref('')

function isItemUnread(item) {
  if (!item) return false
  if (typeof item.isRead === 'boolean') return !item.isRead
  if (typeof item.read === 'boolean') return !item.read
  if ('readAt' in item) return !item.readAt
  return false
}

function getItemMessage(item) {
  return item?.message || item?.body || item?.content || ''
}

function formatCategory(item) {
  const raw = item?.type || item?.category || item?.event || ''
  if (!raw) return 'Info'
  return String(raw)
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatShortDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
}

function extractList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.data?.items)) return res.data.items
  if (Array.isArray(res?.items)) return res.items
  return []
}

function extractUnreadCount(res) {
  if (typeof res === 'number') return res
  const d = res?.data ?? res
  if (typeof d === 'number') return d
  const count = d?.unreadCount ?? d?.count ?? d?.total
  return typeof count === 'number' && !Number.isNaN(count) ? count : 0
}

async function fetchUnreadCount() {
  try {
    const res = await getUnreadNotificationCount()
    const count = extractUnreadCount(res)
    unreadCount.value = count
    emit('unread-change', count)
  } catch {
    // ignore background badge failure
  }
}

async function fetchList() {
  loading.value = true
  error.value = ''
  try {
    const params = { page: 1, limit: props.limit }
    if (filterMode.value === 'unread') params.unreadOnly = 'true'
    const res = await getNotifications(params)
    items.value = extractList(res)
  } catch (err) {
    error.value = err?.message || 'Gagal memuat notifikasi.'
  } finally {
    loading.value = false
  }
}

async function fetchAll() {
  await Promise.allSettled([fetchList(), fetchUnreadCount()])
}

function toggleOpen() {
  open.value = !open.value
  if (open.value) {
    fetchAll()
  }
}

function setFilter(mode) {
  if (filterMode.value === mode) return
  filterMode.value = mode
  fetchList()
}

async function handleOpenItem(item) {
  if (isItemUnread(item) && item?.id) {
    try {
      await markNotificationRead(item.id)
      const nowIso = new Date().toISOString()
      const nextItems = items.value.map((n) =>
        String(n.id) === String(item.id)
          ? { ...n, isRead: true, read: true, readAt: nowIso }
          : n
      )
      items.value = filterMode.value === 'unread' ? nextItems.filter(isItemUnread) : nextItems
      unreadCount.value = Math.max(0, unreadCount.value - 1)
      emit('unread-change', unreadCount.value)
    } catch (err) {
      emit('toast', err?.message || 'Gagal menandai notifikasi sebagai dibaca.')
    }
  }

  open.value = false
  const targetRoute = item?.data?.route || item?.meta?.route || ''
  if (targetRoute) {
    router.push(tenantPath(targetRoute)).catch(() => {})
  } else if (props.fallbackPath) {
    router.push(tenantPath(props.fallbackPath)).catch(() => {})
  }
}

async function handleMarkAll() {
  if (markingAll.value) return
  markingAll.value = true
  try {
    await markAllNotificationsRead()
    const nowIso = new Date().toISOString()
    items.value =
      filterMode.value === 'unread'
        ? []
        : items.value.map((n) => ({ ...n, isRead: true, read: true, readAt: n.readAt || nowIso }))
    unreadCount.value = 0
    emit('unread-change', 0)
    emit('toast', 'Semua notifikasi ditandai sudah dibaca.')
  } catch (err) {
    emit('toast', err?.message || 'Gagal menandai seluruh notifikasi.')
  } finally {
    markingAll.value = false
  }
}

function goToFallback() {
  open.value = false
  if (props.fallbackPath) {
    router.push(tenantPath(props.fallbackPath))
  }
}

function handleClickOutside(e) {
  if (open.value && containerRef.value && !containerRef.value.contains(e.target)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  fetchUnreadCount()
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
