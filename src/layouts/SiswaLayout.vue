<template>
  <div class="min-h-screen flex bg-background">
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"
      @click="mobileMenuOpen = false"
    ></div>

    <!-- Student Sidebar -->
    <aside
      aria-label="Navigasi Portal Siswa"
      class="fixed inset-y-0 left-0 z-50 w-64 h-[100dvh] lg:sticky lg:top-0 lg:h-screen overflow-y-auto bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0 print:hidden"
      :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="flex flex-col">
        <div class="px-gutter-md pt-gutter-md pb-gutter-sm border-b border-surface/10 flex items-center justify-between gap-gutter-sm">
          <div class="flex items-center gap-gutter-sm min-w-0">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <GraduationCap class="w-5 h-5" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Siswa</span>
              <span class="font-body text-label-sm text-accent truncate">{{ schoolName }}</span>
            </div>
          </div>
          <button
            @click="mobileMenuOpen = false"
            type="button"
            aria-label="Tutup menu"
            class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary cursor-pointer shrink-0"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="px-gutter-md pt-gutter-md pb-gutter-xs">
          <div class="px-gutter-sm py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-border-strong">Kelas</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm truncate">
              {{ className }}
            </span>
          </div>
        </div>

        <nav class="px-gutter-sm py-gutter-sm flex flex-col gap-1">
          <router-link
            v-for="item in navItems"
            :key="item.to"
            :to="tenantPath(item.to)"
            @click="mobileMenuOpen = false"
            class="flex items-center justify-between gap-gutter-sm px-gutter-sm py-2.5 rounded-md font-label text-label-md transition-colors"
            :class="isActive(item.to) ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
          >
            <span class="flex items-center gap-gutter-sm min-w-0">
              <component :is="item.icon" class="w-4 h-4 shrink-0" />
              <span class="truncate">{{ item.label }}</span>
            </span>
            <span
              v-if="item.badge && unreadCount > 0"
              class="px-2 py-0.5 rounded-full font-mono text-mono-sm tabular-nums shrink-0"
              :class="isActive(item.to) ? 'bg-surface text-primary' : 'bg-primary text-on-primary'"
            >
              {{ unreadCount }}
            </span>
          </router-link>
        </nav>
      </div>

      <div class="p-gutter-md border-t border-surface/10 flex items-center justify-between gap-gutter-sm">
        <div class="flex items-center gap-gutter-sm min-w-0">
          <span class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-sm shrink-0">
            {{ studentInitials }}
          </span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">{{ studentName }}</span>
            <span class="font-body text-label-sm text-border-strong truncate">
              {{ studentNisn ? `NISN ${studentNisn}` : 'Siswa' }} • {{ className }}
            </span>
          </div>
        </div>
        <button
          @click="logout"
          type="button"
          aria-label="Keluar"
          title="Keluar"
          class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0"
        >
          <LogOut class="w-4 h-4" />
        </button>
      </div>
    </aside>

    <!-- Main Column -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-gutter-md md:px-gutter-lg py-3 print:hidden">
        <div class="flex items-center justify-between gap-gutter-md">
          <div class="flex items-center gap-gutter-md min-w-0">
            <button
              @click="mobileMenuOpen = true"
              type="button"
              aria-label="Buka menu"
              class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0"
            >
              <Menu class="w-4 h-4" />
            </button>
            <div class="flex flex-col min-w-0">
              <span class="font-headline text-title-md text-text-primary truncate">{{ pageMeta.title }}</span>
              <span class="font-body text-label-sm text-text-secondary truncate">{{ pageMeta.subtitle }}</span>
            </div>
          </div>

          <div class="flex items-center gap-gutter-sm shrink-0 relative">
            <span
              v-if="academicYearLabel"
              class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm"
            >
              {{ academicYearLabel }}
            </span>

            <!-- Notification Bell Button -->
            <div ref="bellContainerRef" class="relative">
              <button
                @click="bellOpen = !bellOpen"
                type="button"
                aria-label="Notifikasi pengumuman"
                :aria-expanded="bellOpen"
                class="relative inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface text-text-primary border border-border hover:bg-surface-subtle cursor-pointer"
              >
                <Bell class="w-5 h-5" />
                <span
                  v-if="unreadCount > 0"
                  class="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-error text-on-error font-mono text-mono-sm flex items-center justify-center tabular-nums"
                >
                  {{ unreadCount }}
                </span>
              </button>

              <!-- Notification Dropdown -->
              <div
                v-if="bellOpen"
                class="absolute right-0 top-12 w-80 sm:w-96 bg-surface border border-border rounded-xl shadow-xl overflow-hidden z-50"
              >
                <div class="px-4 py-3 border-b border-border flex items-center justify-between bg-surface-subtle">
                  <span class="font-headline text-title-md text-text-primary">Notifikasi Pengumuman</span>
                  <button
                    v-if="unreadCount > 0"
                    @click="markAllRead"
                    type="button"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Tandai Semua Dibaca
                  </button>
                </div>
                <div v-if="announcements.length > 0" class="divide-y divide-border max-h-80 overflow-y-auto">
                  <button
                    v-for="ann in announcements.slice(0, 5)"
                    :key="ann.id"
                    type="button"
                    @click="openAnnouncement(ann)"
                    class="w-full text-left p-3.5 flex flex-col gap-1 cursor-pointer transition-colors"
                    :class="isUnread(ann.id) ? 'bg-primary-soft/50 hover:bg-primary-soft' : 'hover:bg-surface-subtle'"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span
                        class="px-2 py-0.5 rounded-full font-label text-label-sm"
                        :class="isUnread(ann.id) ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle'"
                      >
                        {{ formatRoleLabel(ann.targetRoles) }}
                      </span>
                      <span class="flex items-center gap-1.5 font-mono text-mono-sm text-text-secondary">
                        <span v-if="isUnread(ann.id)" class="w-2 h-2 rounded-full bg-primary"></span>
                        {{ formatShortDate(ann.publishedAt || ann.createdAt) }}
                      </span>
                    </div>
                    <p class="font-label text-label-md" :class="isUnread(ann.id) ? 'text-text-primary' : 'text-text-secondary'">
                      {{ ann.title }}
                    </p>
                    <p class="font-body text-body-sm text-text-secondary line-clamp-2">
                      {{ ann.content }}
                    </p>
                  </button>
                </div>
                <div v-else class="p-6 text-center font-body text-body-sm text-text-secondary">
                  Belum ada pengumuman terbaru.
                </div>
                <div class="p-2.5 border-t border-border bg-surface-subtle text-center">
                  <button
                    type="button"
                    @click="goToPengumuman"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Lihat Semua Pengumuman
                  </button>
                </div>
              </div>
            </div>

            <button
              @click="logout"
              type="button"
              class="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-error font-label text-label-sm hover:bg-surface-subtle cursor-pointer"
            >
              <LogOut class="w-4 h-4" /> <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg print:p-0 print:max-w-none">
        <router-view />
      </main>
    </div>

    <!-- Layout Toast -->
    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5 font-label text-label-sm print:hidden"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toastMessage }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, provide, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { tenantPath } from '../router/tenant'
import { getActiveSchoolSlug } from '../services/http'
import { getStudentPortal, getStudentAnnouncements } from '../services/api/siswaPortal'
import {
  GraduationCap,
  LayoutDashboard,
  CalendarDays,
  CalendarCheck,
  BookOpen,
  Award,
  Megaphone,
  UserCircle,
  Menu,
  X,
  LogOut,
  Bell,
  CheckCircle2,
} from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const mobileMenuOpen = ref(false)
const bellOpen = ref(false)
const bellContainerRef = ref(null)
const toastMessage = ref('')
let toastTimer = null

const portalData = ref(null)
const portalLoading = ref(true)
const portalError = ref('')
const announcements = ref([])

const readStorageKey = computed(() => {
  const slug = getActiveSchoolSlug()
  const userId = auth.user?.id || portalData.value?.profile?.id || 'guest'
  return `sims_siswa_read_ann_${slug}_${userId}`
})

const readIds = ref(new Set())

function loadReadIds() {
  try {
    const raw = localStorage.getItem(readStorageKey.value)
    if (raw) {
      readIds.value = new Set(JSON.parse(raw))
    }
  } catch {
    readIds.value = new Set()
  }
}

function saveReadIds() {
  try {
    localStorage.setItem(readStorageKey.value, JSON.stringify([...readIds.value]))
  } catch {
    // ignore storage errors
  }
}

function isUnread(id) {
  return !readIds.value.has(String(id))
}

function markRead(id) {
  const key = String(id)
  if (!readIds.value.has(key)) {
    const next = new Set(readIds.value)
    next.add(key)
    readIds.value = next
    saveReadIds()
  }
}

function markAllRead(ids) {
  const list = Array.isArray(ids) ? ids : announcements.value.map((a) => a.id)
  const next = new Set(readIds.value)
  list.forEach((id) => next.add(String(id)))
  readIds.value = next
  saveReadIds()
  showToast('Semua notifikasi pengumuman ditandai sudah dibaca')
}

const unreadCount = computed(() => announcements.value.filter((a) => isUnread(a.id)).length)

const schoolName = computed(() => auth.schoolName || 'SIMS Sekolah')
const studentName = computed(() => portalData.value?.profile?.name || auth.displayName || 'Siswa')
const studentNisn = computed(() => portalData.value?.profile?.nisn || auth.user?.identifier || '')
const studentInitials = computed(() => {
  const name = studentName.value
  if (!name || name === '-') return 'SW'
  const parts = name.split(' ').filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.substring(0, 2).toUpperCase()
})
const className = computed(() => portalData.value?.class?.name || 'Belum ada kelas')
const academicYearLabel = computed(() => {
  const ay = portalData.value?.academicYear
  if (!ay?.year) return ''
  const sem = ay.activeSemester ? ` • ${ay.activeSemester === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''
  return `TA ${ay.year}${sem}`
})

const navItems = [
  { label: 'Dashboard', to: '/siswa/portal', icon: LayoutDashboard },
  { label: 'Jadwal Pelajaran', to: '/siswa/jadwal', icon: CalendarDays },
  { label: 'Absensi Saya', to: '/siswa/absensi', icon: CalendarCheck },
  { label: 'Nilai Saya', to: '/siswa/nilai', icon: BookOpen },
  { label: 'E-Rapor', to: '/siswa/e-rapor', icon: Award },
  { label: 'Pengumuman', to: '/siswa/pengumuman', icon: Megaphone, badge: true },
  { label: 'Profil Saya', to: '/siswa/profil', icon: UserCircle },
]

function isActive(subPath) {
  return route.path === tenantPath(subPath) || route.path.endsWith(subPath)
}

const pageMeta = computed(() => {
  if (isActive('/siswa/jadwal')) {
    return {
      title: `Jadwal Pelajaran — ${className.value}`,
      subtitle: academicYearLabel.value || 'Jadwal pelajaran semester aktif',
    }
  }
  if (isActive('/siswa/absensi')) {
    return {
      title: `Absensi Saya — ${studentName.value}`,
      subtitle: `Riwayat kehadiran kelas ${className.value}`,
    }
  }
  if (isActive('/siswa/nilai')) {
    return {
      title: `Nilai Akademik — ${studentName.value}`,
      subtitle: 'Rekapitulasi nilai Tugas, UTS, dan UAS',
    }
  }
  if (isActive('/siswa/e-rapor')) {
    return {
      title: 'E-Rapor Digital',
      subtitle: academicYearLabel.value || 'Laporan hasil belajar resmi yang telah diterbitkan',
    }
  }
  if (isActive('/siswa/pengumuman')) {
    return {
      title: 'Pengumuman Sekolah',
      subtitle: 'Informasi resmi dari sekolah untuk siswa',
    }
  }
  if (isActive('/siswa/profil')) {
    return {
      title: 'Profil & Akun Siswa',
      subtitle: 'Data identitas siswa dan status akun aktif',
    }
  }
  return {
    title: `Halo, ${studentName.value}`,
    subtitle: `Kelas ${className.value}${studentNisn.value ? ` • NISN ${studentNisn.value}` : ''}`,
  }
})

function formatRoleLabel(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Sekolah'
  if (roles.includes('student')) return 'Siswa'
  if (roles.includes('teacher')) return 'Guru'
  if (roles.includes('principal')) return 'Kepsek'
  return 'Admin TU'
}

function formatShortDate(value) {
  if (!value) return '-'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
}

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

function openAnnouncement(ann) {
  markRead(ann.id)
  bellOpen.value = false
  router.push({ path: tenantPath('/siswa/pengumuman'), query: { id: ann.id } })
}

function goToPengumuman() {
  bellOpen.value = false
  router.push(tenantPath('/siswa/pengumuman'))
}

async function fetchPortalAndAnnouncements() {
  portalLoading.value = true
  portalError.value = ''
  try {
    const [portalRes, annRes] = await Promise.allSettled([
      getStudentPortal(),
      getStudentAnnouncements({ limit: 50 }),
    ])

    if (portalRes.status === 'fulfilled') {
      portalData.value = portalRes.value?.data || portalRes.value
      loadReadIds()
    } else {
      portalError.value = portalRes.reason?.message || 'Gagal memuat data portal siswa.'
    }

    if (annRes.status === 'fulfilled' && Array.isArray(annRes.value)) {
      announcements.value = annRes.value
    } else if (Array.isArray(portalData.value?.announcements)) {
      announcements.value = portalData.value.announcements
    }
  } finally {
    portalLoading.value = false
  }
}

function handleClickOutside(e) {
  if (bellOpen.value && bellContainerRef.value && !bellContainerRef.value.contains(e.target)) {
    bellOpen.value = false
  }
}

provide('siswaContext', {
  portalData,
  portalLoading,
  portalError,
  announcements,
  isUnread,
  markRead,
  markAllRead,
  refreshPortal: fetchPortalAndAnnouncements,
  showToast,
})

onMounted(() => {
  loadReadIds()
  document.addEventListener('click', handleClickOutside)
  fetchPortalAndAnnouncements()
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  clearTimeout(toastTimer)
})

function logout() {
  auth.logout()
  router.push(tenantPath('/auth/login'))
}
</script>
