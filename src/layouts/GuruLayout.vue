<template>
  <div class="min-h-screen flex bg-background print:block print:min-h-0">
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden print:hidden"
      @click="mobileMenuOpen = false"
    ></div>

    <!-- Static Sticky Sidebar (Desktop) & Drawer (Mobile, NO bottom navigation bar) -->
    <aside
      aria-label="Navigasi Guru dan Wali Kelas"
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
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Guru</span>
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
            <span class="font-label text-label-sm text-border-strong">Peran</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm truncate">
              {{ roleBadgeLabel }}
            </span>
          </div>
        </div>

        <nav class="px-gutter-sm py-gutter-sm flex flex-col gap-4">
          <div v-for="group in navGroups" :key="group.section" class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider truncate">
              {{ group.section }}
            </span>
            <router-link
              v-for="item in group.items"
              :key="item.path"
              :to="tenantPath(item.path)"
              @click="mobileMenuOpen = false"
              class="flex items-center justify-between gap-gutter-sm px-2.5 py-2 rounded-md font-label text-label-md transition-colors"
              :class="isActive(item.path) ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
            >
              <span class="flex items-center gap-2 min-w-0">
                <component :is="item.icon" class="w-4 h-4 shrink-0" />
                <span class="truncate">{{ item.name }}</span>
              </span>
              <span
                v-if="item.isNotif && unreadCount > 0"
                class="px-2 py-0.5 rounded-full font-mono text-[11px] tabular-nums shrink-0"
                :class="isActive(item.path) ? 'bg-surface text-primary' : 'bg-primary text-on-primary'"
              >
                {{ unreadCount }}
              </span>
              <span
                v-else-if="item.badge"
                class="px-1.5 py-0.5 rounded-full font-mono text-[11px] shrink-0"
                :class="isActive(item.path) ? 'bg-surface/20 text-on-primary' : 'bg-surface/10 text-accent'"
              >
                {{ item.badge }}
              </span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-gutter-md border-t border-surface/10 flex items-center justify-between gap-gutter-sm">
        <div class="flex items-center gap-gutter-sm min-w-0">
          <span class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-sm shrink-0">
            {{ teacherInitials }}
          </span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">{{ teacherName }}</span>
            <span class="font-body text-label-sm text-border-strong truncate">{{ footerSubtitle }}</span>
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
    <div class="flex-1 min-w-0 flex flex-col print:block">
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

            <!-- Notification Bell Dropdown -->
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

              <div
                v-if="bellOpen"
                class="absolute right-0 top-12 w-80 sm:w-96 bg-surface border border-border rounded-xl shadow-xl overflow-hidden z-50"
              >
                <div class="px-4 py-3 border-b border-border flex items-center justify-between bg-surface-subtle">
                  <span class="font-headline text-title-md text-text-primary">Notifikasi Guru ({{ unreadCount }})</span>
                  <button
                    v-if="unreadCount > 0"
                    @click="markAllRead"
                    type="button"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Tandai Dibaca
                  </button>
                </div>
                <div v-if="announcements.length > 0" class="divide-y divide-border max-h-80 overflow-y-auto">
                  <button
                    v-for="ann in announcements.slice(0, 5)"
                    :key="ann.id"
                    type="button"
                    @click="openNotif(ann)"
                    class="w-full text-left p-3.5 flex flex-col gap-1 cursor-pointer transition-colors"
                    :class="isUnread(ann.id) ? 'bg-primary-soft/50 hover:bg-primary-soft' : 'hover:bg-surface-subtle'"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span
                        class="px-2 py-0.5 rounded-full font-label text-label-sm"
                        :class="isUnread(ann.id) ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle'"
                      >
                        {{ formatTargetRoles(ann.targetRoles) }}
                      </span>
                      <span class="flex items-center gap-1.5 font-mono text-mono-sm text-text-secondary">
                        <span v-if="isUnread(ann.id)" class="w-2 h-2 rounded-full bg-primary"></span>
                        {{ formatShortDate(ann.publishedAt || ann.createdAt) }}
                      </span>
                    </div>
                    <p class="font-label text-label-md" :class="isUnread(ann.id) ? 'text-text-primary' : 'text-text-secondary'">
                      {{ ann.title }}
                    </p>
                    <p class="font-body text-body-sm text-text-secondary line-clamp-2">{{ ann.content }}</p>
                  </button>
                </div>
                <div v-else class="p-6 text-center font-body text-body-sm text-text-secondary">
                  Belum ada pengumuman terbaru.
                </div>
                <div class="p-2.5 border-t border-border bg-surface-subtle text-center">
                  <button
                    type="button"
                    @click="bellOpen = false; router.push(tenantPath('/guru/pengumuman'))"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Buka Halaman Pengumuman
                  </button>
                </div>
              </div>
            </div>

            <button
              @click="logout"
              type="button"
              class="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-error font-label text-label-sm hover:bg-surface-subtle cursor-pointer"
            >
              <LogOut class="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1 p-gutter-md md:p-gutter-lg max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg print:block print:p-0 print:max-w-none">
        <router-view />
      </main>
    </div>

    <!-- Shared Toast -->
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
import {
  getTeacherAcademicYears,
  getTeacherSubjects,
  getTeacherClasses,
  getTeacherSchedules,
} from '../services/api/guru'
import { getAnnouncements } from '../services/api/announcement'
import {
  GraduationCap,
  LayoutDashboard,
  CalendarDays,
  CalendarCheck,
  BookOpen,
  NotebookPen,
  Megaphone,
  Users,
  ClipboardCheck,
  Table2,
  MessageSquareText,
  FileCheck2,
  Bell,
  Menu,
  X,
  LogOut,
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

const contextLoading = ref(true)
const activeAcademicYear = ref(null)
const subjects = ref([])
const classes = ref([])
const schedules = ref([])
const announcements = ref([])

const readStorageKey = computed(() => {
  const slug = getActiveSchoolSlug()
  const userId = auth.user?.id || 'guest'
  return `sims_guru_read_ann_${slug}_${userId}`
})

const readIds = ref(new Set())

function loadReadIds() {
  try {
    const raw = localStorage.getItem(readStorageKey.value)
    if (raw) readIds.value = new Set(JSON.parse(raw))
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
  showToast('Semua notifikasi ditandai sudah dibaca')
}

const unreadCount = computed(() => announcements.value.filter((a) => isUnread(a.id)).length)

const schoolName = computed(() => auth.schoolName || 'SIMS Sekolah')
const teacherName = computed(() => auth.displayName || 'Guru')
const teacherInitials = computed(() => auth.displayInitials || 'GR')

const homeroomClass = computed(() => auth.user?.profile?.homeroomClass || null)
const isHomeroomTeacher = computed(() => !!(auth.user?.profile?.isHomeroomTeacher || homeroomClass.value?.id))

const subjectLabel = computed(() => {
  if (subjects.value.length === 0) return 'Guru'
  if (subjects.value.length === 1) return subjects.value[0].name
  return `${subjects.value[0].name} +${subjects.value.length - 1}`
})

const roleBadgeLabel = computed(() => {
  if (isHomeroomTeacher.value && homeroomClass.value?.name) {
    return `Wali ${homeroomClass.value.name}`
  }
  return 'Guru Mapel'
})

const footerSubtitle = computed(() => {
  if (isHomeroomTeacher.value && homeroomClass.value?.name) {
    return `${subjectLabel.value} • Wali ${homeroomClass.value.name}`
  }
  return subjectLabel.value
})

const academicYearLabel = computed(() => {
  const ay = activeAcademicYear.value
  if (!ay?.year) return ''
  const sem = ay.activeSemester ? ` • ${ay.activeSemester === 'ganjil' ? 'Ganjil' : 'Genap'}` : ''
  return `TA ${ay.year}${sem}`
})

const navGroups = computed(() => {
  const groups = [
    {
      section: 'Mengajar',
      items: [
        {
          name: 'Dashboard',
          path: '/guru/dasbor',
          title: `Halo, ${teacherName.value}`,
          subtitle: footerSubtitle.value,
          icon: LayoutDashboard,
        },
        {
          name: 'Jadwal Mengajar',
          path: '/guru/jadwal',
          title: 'Jadwal Mengajar Mingguan',
          subtitle: academicYearLabel.value || 'Jadwal mengajar semester aktif',
          icon: CalendarDays,
          badge: schedules.value.length > 0 ? `${schedules.value.length} Sesi` : null,
        },
        {
          name: 'Absensi Mengajar',
          path: '/guru/absensi',
          title: 'Absensi Kelas & Jurnal Singkat',
          subtitle: 'Input presensi harian per kelas (wali kelas) & catatan KBM',
          icon: CalendarCheck,
        },
        {
          name: 'Input Nilai Mapel',
          path: '/guru/nilai',
          title: 'Input Nilai Mata Pelajaran',
          subtitle: 'Kelola nilai Tugas, UTS, UAS & kirim ke wali kelas',
          icon: BookOpen,
        },
        {
          name: 'Jurnal Mengajar',
          path: '/guru/jurnal',
          title: 'Jurnal Mengajar Harian',
          subtitle: 'Catatan topik materi dan perkembangan kelas',
          icon: NotebookPen,
        },
        {
          name: 'Pengumuman',
          path: '/guru/pengumuman',
          title: 'Pengumuman Sekolah',
          subtitle: 'Informasi resmi untuk tenaga pendidik',
          icon: Megaphone,
          isNotif: true,
        },
      ],
    },
  ]

  const waliLabel = homeroomClass.value?.name
    ? `Wali Kelas (${homeroomClass.value.name})`
    : 'Wali Kelas'

  groups.push({
    section: waliLabel,
    items: [
      {
        name: 'Ringkasan & Siswa',
        path: '/guru/walikelas',
        title: `Ringkasan & Data Siswa${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
        subtitle: academicYearLabel.value || 'Daftar siswa kelas perwalian',
        icon: Users,
      },
      {
        name: 'Rekap Absensi Kelas',
        path: '/guru/walikelas/absensi',
        title: `Input & Rekap Absensi${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
        subtitle: 'Presensi harian massal kelas perwalian',
        icon: ClipboardCheck,
      },
      {
        name: 'Nilai & Leger',
        path: '/guru/walikelas/leger',
        title: `Rekap Nilai & Leger${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
        subtitle: 'Pantau setoran nilai dari guru mata pelajaran',
        icon: Table2,
      },
      {
        name: 'Catatan Bimbingan',
        path: '/guru/walikelas/catatan',
        title: `Catatan Wali Kelas${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
        subtitle: 'Catatan perkembangan & keputusan kenaikan siswa di E-Rapor',
        icon: MessageSquareText,
      },
      {
        name: 'Pengumuman Kelas',
        path: '/guru/walikelas/pengumuman',
        title: 'Pengumuman Kelas & Mengajar',
        subtitle: 'Kirim informasi ke kelas perwalian atau kelas yang diajar',
        icon: Megaphone,
      },
      {
        name: 'E-Rapor & Validasi',
        path: '/guru/walikelas/e-rapor',
        title: `Sistem E-Rapor${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
        subtitle: 'Validasi, teruskan ke TU, dan cetak/terbitkan E-Rapor',
        icon: FileCheck2,
      },
    ],
  })

  return groups
})

const allNavItems = computed(() => navGroups.value.flatMap((g) => g.items))

function isActive(subPath) {
  const target = tenantPath(subPath)
  if (subPath === '/guru/walikelas/e-rapor') {
    return route.path === target || route.path.startsWith(`${target}/`)
  }
  return route.path === target
}

const pageMeta = computed(() => {
  if (route.path === tenantPath('/guru/walikelas/e-rapor/profil')) {
    return {
      title: `Profil Rapor Siswa${homeroomClass.value?.name ? ` — ${homeroomClass.value.name}` : ''}`,
      subtitle: 'Identitas peserta didik standar nasional (Kemendikbud / Dapodik)',
    }
  }
  const matched = allNavItems.value.find((item) => isActive(item.path))
  return matched
    ? { title: matched.title, subtitle: matched.subtitle }
    : { title: `Halo, ${teacherName.value}`, subtitle: 'Portal Guru & Wali Kelas' }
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
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })
}

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

function openNotif(ann) {
  markRead(ann.id)
  bellOpen.value = false
  router.push({ path: tenantPath('/guru/pengumuman'), query: { id: ann.id } })
}

function handleClickOutside(e) {
  if (bellOpen.value && bellContainerRef.value && !bellContainerRef.value.contains(e.target)) {
    bellOpen.value = false
  }
}

function normalizeList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

async function fetchTeacherContext() {
  contextLoading.value = true
  try {
    await auth.fetchMe()
    loadReadIds()

    const [ayRes, subjRes, clsRes, schRes, annRes] = await Promise.allSettled([
      getTeacherAcademicYears(),
      getTeacherSubjects(),
      getTeacherClasses(),
      getTeacherSchedules(),
      getAnnouncements({ limit: 50 }),
    ])

    if (ayRes.status === 'fulfilled') {
      const list = normalizeList(ayRes.value)
      activeAcademicYear.value = list.find((a) => a.isActive) || list[0] || null
    }
    if (subjRes.status === 'fulfilled') subjects.value = normalizeList(subjRes.value)
    if (clsRes.status === 'fulfilled') classes.value = normalizeList(clsRes.value)
    if (schRes.status === 'fulfilled') schedules.value = normalizeList(schRes.value)
    if (annRes.status === 'fulfilled') announcements.value = normalizeList(annRes.value)
  } finally {
    contextLoading.value = false
  }
}

provide('guruUI', { showToast })
provide('guruContext', {
  contextLoading,
  activeAcademicYear,
  homeroomClass,
  isHomeroomTeacher,
  subjects,
  classes,
  schedules,
  announcements,
  isUnread,
  markRead,
  markAllRead,
  refreshContext: fetchTeacherContext,
})

onMounted(() => {
  loadReadIds()
  document.addEventListener('click', handleClickOutside)
  fetchTeacherContext()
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
