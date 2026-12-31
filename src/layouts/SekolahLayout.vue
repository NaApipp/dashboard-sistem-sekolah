<template>
  <div class="min-h-screen flex bg-background">
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden print:hidden"
      @click="mobileMenuOpen = false"
    ></div>

    <!-- Unified Sidebar: Admin Sekolah / TU -->
    <aside
      aria-label="Navigasi Admin Sekolah / TU"
      class="fixed inset-y-0 left-0 z-50 w-64 h-screen bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0 lg:sticky lg:top-0 print:hidden"
      :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="flex flex-col min-h-0 flex-1">
        <!-- Brand Header -->
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-3 shrink-0">
          <div class="flex items-center justify-between lg:hidden">
            <span class="font-label text-label-sm text-border-strong">Menu Navigasi</span>
            <button
              type="button"
              aria-label="Tutup menu navigasi"
              class="p-1 rounded-sm text-border-strong hover:text-on-secondary hover:bg-surface/10 cursor-pointer"
              @click="mobileMenuOpen = false"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="flex items-center gap-2">
            <div
              class="w-9 h-9 rounded-md flex items-center justify-center shrink-0 shadow-sm overflow-hidden"
              :class="schoolLogo ? 'bg-surface border border-surface/20' : 'bg-primary text-on-primary'"
            >
              <img
                v-if="schoolLogo"
                :src="schoolLogo"
                :alt="`Logo ${schoolName}`"
                class="w-full h-full object-contain p-0.5"
              />
              <Layers v-else class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS</span>
              <span class="font-body text-label-sm text-accent truncate">{{ schoolName }}</span>
            </div>
          </div>
        </div>

        <!-- Unified Role Badge -->
        <div class="px-4 pt-3 pb-1 shrink-0">
          <div class="px-3 py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Peran</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm">Admin Sekolah / TU</span>
          </div>
        </div>

        <!-- Unified Navigation Menu (scrollable, scrollbar tersembunyi) -->
        <nav class="sidebar-nav-scroll px-2 py-2 flex flex-col gap-3 overflow-y-auto flex-1 min-h-0">
          <div class="flex flex-col gap-0.5">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Utama</span>
            <router-link
              :to="tenantPath('/sekolah/dasbor')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors text-left"
              :class="isActive('/sekolah/dasbor') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <LayoutDashboard class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Dashboard</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-0.5">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Data Induk</span>
            <router-link
              :to="tenantPath('/sekolah/siswa')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/siswa') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Users class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Siswa</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/guru')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/guru') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <GraduationCap class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Guru &amp; Staf</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/impor-excel')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/impor-excel') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <FileSpreadsheet class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Impor Excel</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/kelas')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/kelas') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <School class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Kelas &amp; Rombel</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/atur-wali-kelas')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/atur-wali-kelas') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <UserCheck class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Atur Wali Kelas</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/kelola-akun')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/kelola-akun') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <KeyRound class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Kelola Akun</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/mapel')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/mapel') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <BookMarked class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Mata Pelajaran</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/tahun-ajaran')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/tahun-ajaran') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <CalendarRange class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Tahun Ajaran</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/kenaikan-kelas')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/kenaikan-kelas') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <TrendingUp class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Kenaikan Kelas &amp; Kelulusan</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/mutasi-siswa')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/mutasi-siswa') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <ArrowLeftRight class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Mutasi Siswa</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-0.5">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Pembelajaran</span>
            <router-link
              :to="tenantPath('/sekolah/jadwal')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/jadwal') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <CalendarDays class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Jadwal Pelajaran</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/jadwal-konfigurasi')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/jadwal-konfigurasi') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Clock class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Pengaturan Jam Pelajaran</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/rekap-absensi')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/rekap-absensi') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <CalendarCheck class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Absensi</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/monitoring-penilaian')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/monitoring-penilaian') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <BookOpen class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Penilaian</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/rapor-leger')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/rapor-leger') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Award class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Rapor &amp; Leger</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-0.5">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Laporan &amp; Komunikasi</span>
            <router-link
              :to="tenantPath('/sekolah/pusat-laporan')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/pusat-laporan') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <BarChart3 class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Laporan</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/arsip')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/arsip') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Archive class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Arsip Dokumen</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/pengumuman')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/pengumuman') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Megaphone class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Pengumuman</span>
            </router-link>
            <router-link
              :to="{ path: tenantPath('/sekolah/pengumuman'), hash: '#riwayat' }"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="route.path === tenantPath('/sekolah/pengumuman') && route.hash === '#riwayat' ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <History class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Riwayat Pengumuman</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-0.5">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Sistem</span>
            <router-link
              :to="tenantPath('/sekolah/kelola-akun')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/kelola-akun') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <ShieldCheck class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Pengguna &amp; Akses</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/invois')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/invois') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <Receipt class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Invois &amp; Pengeluaran</span>
            </router-link>
            <router-link
              :to="tenantPath('/sekolah/akun')"
              class="flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-colors"
              :class="isActive('/sekolah/akun') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'"
              @click="mobileMenuOpen = false"
            >
              <UserCircle class="w-4 h-4 shrink-0" aria-hidden="true" />
              <span class="font-label text-label-md">Profil Saya</span>
            </router-link>
          </div>
        </nav>
      </div>

      <!-- User Profile Footer -->
      <div class="p-4 border-t border-surface/10 flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">{{ authStore.displayInitials }}</span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">{{ authStore.displayName }}</span>
            <span class="font-body text-label-sm text-border-strong truncate">Admin Sekolah / TU</span>
          </div>
        </div>
        <button
          type="button"
          aria-label="Keluar"
          class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0"
          @click="handleLogout"
        >
          <LogOut class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Sticky Topbar -->
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 md:px-6 py-3 print:hidden">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <button
              type="button"
              aria-label="Buka menu navigasi"
              class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0"
              @click="mobileMenuOpen = true"
            >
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
                <option v-for="ta in tahunAjaranList" :key="ta.id || ta.year" :selected="ta.isActive">
                  TA {{ ta.year }} • {{ (ta.activeSemester || ta.semester || 'Ganjil').toUpperCase() }}
                </option>
                <option v-if="tahunAjaranList.length === 0" selected>{{ activeTahunAjaran }}</option>
              </select>
            </div>
            <router-link
              :to="tenantPath('/sekolah/pengumuman')"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 transition-colors"
            >
              <Plus class="w-3.5 h-3.5" aria-hidden="true" />
              <span class="hidden sm:inline">Buat Pengumuman</span>
            </router-link>
          </div>
        </div>
      </header>

      <main class="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6 print:p-0 print:max-w-none">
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
import { getTahunAjaranList } from '../services/api/tahunAjaran'
import { http } from '../services/http'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  BookMarked,
  CalendarRange,
  CalendarDays,
  Clock,
  TrendingUp,
  ArrowLeftRight,
  Megaphone,
  History,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Plus,
  Layers,
  FileSpreadsheet,
  UserCheck,
  KeyRound,
  Award,
  Archive,
  CalendarCheck,
  BookOpen,
  BarChart3,
  ShieldCheck,
  Settings,
  Receipt,
  HelpCircle,
  UserCircle,
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const schoolName = computed(() => authStore.schoolName)
const schoolLogo = ref('')
const tahunAjaranList = ref([])
const activeTahunAjaran = ref('TA -')

function updateFavicon(logoUrl) {
  if (!logoUrl) return
  let link = document.querySelector("link[rel~='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.href = logoUrl
}

onMounted(async () => {
  try {
    const profile = await http('/school-profile')
    if (profile?.logo_sekolah) {
      schoolLogo.value = profile.logo_sekolah
      updateFavicon(profile.logo_sekolah)
    }
  } catch {
    schoolLogo.value = ''
  }

  try {
    const tRes = await getTahunAjaranList({ limit: 10 })
    const items = Array.isArray(tRes) ? tRes : (tRes?.data || [])
    tahunAjaranList.value = items
    const active = items.find((i) => i.isActive) || items[0]
    if (active) {
      activeTahunAjaran.value = `TA ${active.year} • ${(active.activeSemester || active.semester || '').toUpperCase()}`
    }
  } catch {
    tahunAjaranList.value = []
  }
})

const navItems = [
  { name: 'Dashboard', path: '/sekolah/dasbor' },
  { name: 'Siswa', path: '/sekolah/siswa' },
  { name: 'Guru & Staf', path: '/sekolah/guru' },
  { name: 'Impor Excel', path: '/sekolah/impor-excel' },
  { name: 'Kelas & Rombel', path: '/sekolah/kelas' },
  { name: 'Atur Wali Kelas', path: '/sekolah/atur-wali-kelas' },
  { name: 'Kelola Akun', path: '/sekolah/kelola-akun' },
  { name: 'Mata Pelajaran', path: '/sekolah/mapel' },
  { name: 'Tahun Ajaran', path: '/sekolah/tahun-ajaran' },
  { name: 'Kenaikan Kelas & Kelulusan', path: '/sekolah/kenaikan-kelas' },
  { name: 'Mutasi Siswa', path: '/sekolah/mutasi-siswa' },
  { name: 'Jadwal Pelajaran', path: '/sekolah/jadwal' },
  { name: 'Pengaturan Jam Pelajaran', path: '/sekolah/jadwal-konfigurasi' },
  { name: 'Absensi', path: '/sekolah/rekap-absensi' },
  { name: 'Penilaian', path: '/sekolah/monitoring-penilaian' },
  { name: 'Rapor & Leger', path: '/sekolah/rapor-leger' },
  { name: 'Laporan', path: '/sekolah/pusat-laporan' },
  { name: 'Arsip Dokumen', path: '/sekolah/arsip' },
  { name: 'Pengumuman', path: '/sekolah/pengumuman' },
  { name: 'Riwayat Pengumuman', path: '/sekolah/pengumuman', hash: '#riwayat' },
  { name: 'Pengguna & Akses', path: '/sekolah/kelola-akun' },
  { name: 'Invois & Pengeluaran', path: '/sekolah/invois' },
  { name: 'Profil Saya', path: '/sekolah/akun' },
]

const isActive = (subPath) => route.path === tenantPath(subPath)

const pageTitle = computed(() => {
  const matched = navItems.find(
    (i) => tenantPath(i.path) === route.path && (!i.hash || i.hash === route.hash)
  )
  return matched?.name || 'Admin Sekolah / TU'
})

function handleLogout() {
  authStore.logout()
  router.push(tenantPath('/auth/login'))
}
</script>

<style scoped>
.sidebar-nav-scroll {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.sidebar-nav-scroll::-webkit-scrollbar {
  display: none;
}
</style>