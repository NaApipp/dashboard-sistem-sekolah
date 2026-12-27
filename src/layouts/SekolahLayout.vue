<template>
  <div class="min-h-[1024px] flex bg-background">
    <div v-if="mobileMenuOpen" class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden" @click="mobileMenuOpen = false"></div>

    <!-- Unified Sidebar: Admin Sekolah / TU -->
    <aside aria-label="Navigasi Admin Sekolah / TU" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0" :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static'">
      <div class="flex flex-col">
        <!-- macOS Window Controls & Brand Header -->
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            </div>
            <button @click="mobileMenuOpen = false" type="button" aria-label="Tutup menu navigasi" class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary hover:bg-surface/10 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
              <Layers class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS</span>
              <span class="font-body text-label-sm text-accent truncate">{{ schoolName }}</span>
            </div>
          </div>
        </div>

        <!-- Unified Role Badge -->
        <div class="px-4 pt-4 pb-1">
          <div class="px-3 py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Peran</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm">Admin Sekolah</span>
          </div>
        </div>

        <!-- Unified Navigation Menu -->
        <nav class="px-2 py-2 flex flex-col gap-4 overflow-y-auto max-h-[calc(1024px-220px)]">
          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Utama</span>
            <router-link :to="tenantPath('/sekolah/dasbor')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors text-left" :class="[currentRoute === tenantPath('/sekolah/dasbor') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2">
                <LayoutDashboard class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span class="font-label text-label-md">Dashboard</span>
              </span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Data Induk</span>
            <router-link :to="tenantPath('/sekolah/siswa')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/siswa') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><Users class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Siswa</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-mono-sm tabular-nums">{{ totalStudents }}</span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/guru')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/guru') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><GraduationCap class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Guru & Staf</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-mono-sm tabular-nums">{{ totalTeachers }}</span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/kelas')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/kelas') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><School class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Kelas & Rombel</span></span>
              <span class="px-2 py-0.5 rounded-full bg-surface/10 text-border-strong font-mono text-mono-sm tabular-nums">{{ totalClasses }}</span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/mapel')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/mapel') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <BookMarked class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Mata Pelajaran</span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/tahun-ajaran')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/tahun-ajaran') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <CalendarRange class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Tahun Ajaran</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Pembelajaran</span>
            <router-link :to="tenantPath('/sekolah/jadwal')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/jadwal') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <CalendarDays class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Jadwal Pelajaran</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Laporan & Komunikasi</span>
            <router-link :to="tenantPath('/sekolah/pengumuman')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/pengumuman') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><Megaphone class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Pengumuman</span></span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/akun')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/akun') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><Users class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Akun Pengguna</span></span>
            </router-link>
            <router-link :to="tenantPath('/sekolah/invois')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-2.5 py-2 rounded-md transition-colors" :class="[currentRoute === tenantPath('/sekolah/invois') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']">
              <span class="flex items-center gap-2"><BookMarked class="w-4 h-4 shrink-0" aria-hidden="true" /><span class="font-label text-label-md">Invois & Tagihan</span></span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Sistem</span>
            <button @click="handleLogout" type="button" class="flex items-center gap-2 px-2.5 py-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary text-left cursor-pointer">
              <LogOut class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Keluar Sesi</span>
            </button>
          </div>
        </nav>
      </div>

      <!-- User Profile Footer -->
      <div class="p-4 border-t border-surface/10 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">{{ authStore.displayInitials }}</span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">{{ authStore.displayName }}</span>
            <span class="font-body text-label-sm text-border-strong truncate">Admin Sekolah</span>
          </div>
        </div>
        <button @click="handleLogout" type="button" class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0" aria-label="Keluar">
          <LogOut class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Sticky Topbar -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 md:px-6 py-3">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <button @click="mobileMenuOpen = true" type="button" aria-label="Buka menu navigasi" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0">
              <Menu class="w-4 h-4" />
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary min-w-0">
              <span>SIMS</span>
              <ChevronRight class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
              <span class="text-text-primary font-medium truncate">{{ pageTitle }}</span>
            </nav>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <div class="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-surface-subtle border border-border">
              <Calendar class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <select aria-label="Tahun Ajaran Aktif" class="bg-transparent border-0 p-0 pr-5 font-label text-label-sm text-text-primary focus:ring-0 cursor-pointer">
                <option selected>TA 2026/2027 • Ganjil</option>
                <option>TA 2025/2026 • Genap</option>
              </select>
            </div>
            <router-link :to="tenantPath('/sekolah/pengumuman')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 transition-colors">
              <Plus class="w-3.5 h-3.5" aria-hidden="true" />
              <span class="hidden sm:inline">Buat Pengumuman</span>
            </router-link>
          </div>
        </div>
      </header>

      <main class="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { tenantPath } from '../router/tenant'
import { getSiswaList } from '../services/api/siswa'
import { getGuruList } from '../services/api/guru'
import { getKelasList } from '../services/api/kelas'
import { getTahunAjaranList } from '../services/api/tahunAjaran'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  BookMarked,
  CalendarRange,
  CalendarDays,
  Megaphone,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Plus,
  Layers
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const schoolName = computed(() => authStore.schoolName)
const totalStudents = ref('-')
const totalTeachers = ref('-')
const totalClasses = ref('-')
const tahunAjaranList = ref([])
const activeTahunAjaran = ref('TA Aktif')

onMounted(async () => {
  try {
    const sRes = await getSiswaList({ limit: 1 })
    totalStudents.value = sRes.meta?.total ?? sRes.total ?? (Array.isArray(sRes.data) ? sRes.data.length : '-')
  } catch (e) { totalStudents.value = '-' }

  try {
    const gRes = await getGuruList({ limit: 1 })
    totalTeachers.value = gRes.meta?.total ?? gRes.total ?? (Array.isArray(gRes.data) ? gRes.data.length : '-')
  } catch (e) { totalTeachers.value = '-' }

  try {
    const kRes = await getKelasList({ limit: 1 })
    totalClasses.value = kRes.meta?.total ?? kRes.total ?? (Array.isArray(kRes.data) ? kRes.data.length : '-')
  } catch (e) { totalClasses.value = '-' }

  try {
    const tRes = await getTahunAjaranList({ limit: 10 })
    const items = tRes.data || tRes.items || []
    tahunAjaranList.value = items
    const active = items.find(i => i.isActive) || items[0]
    if (active) {
      activeTahunAjaran.value = `TA ${active.year} • ${(active.activeSemester || active.semester || '').toUpperCase()}`
    }
  } catch (e) { tahunAjaranList.value = [] }
})

const navItems = [
  { name: 'Dashboard', path: '/sekolah/dasbor', icon: LayoutDashboard },
  { name: 'Siswa', path: '/sekolah/siswa', icon: Users },
  { name: 'Guru & Staf', path: '/sekolah/guru', icon: GraduationCap },
  { name: 'Kelas & Rombel', path: '/sekolah/kelas', icon: School },
  { name: 'Mata Pelajaran', path: '/sekolah/mapel', icon: BookMarked },
  { name: 'Tahun Ajaran', path: '/sekolah/tahun-ajaran', icon: CalendarRange },
  { name: 'Jadwal Pelajaran', path: '/sekolah/jadwal', icon: CalendarDays },
  { name: 'Pengumuman', path: '/sekolah/pengumuman', icon: Megaphone },
]

const currentRoute = computed(() => route.path)
const pageTitle = computed(() => navItems.find(i => i.path === route.path)?.name || 'Admin Sekolah')

function handleLogout() {
  authStore.logout()
  router.push('/auth/login')
}
</script>
