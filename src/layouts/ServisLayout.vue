<template>
  <div class="min-h-screen flex bg-background text-text-primary">
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"
      @click="mobileMenuOpen = false"
    ></div>

    <aside
      aria-label="Navigasi SIMS Service Console"
      class="fixed inset-y-0 left-0 z-50 w-64 bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0 lg:sticky lg:top-0 lg:h-screen"
      :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="flex flex-col min-h-0 flex-1">
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-3">
          <div class="flex items-center justify-between lg:hidden">
            <span class="font-label text-label-sm text-text-muted uppercase tracking-wider">Menu Navigasi</span>
            <button
              @click="mobileMenuOpen = false"
              type="button"
              aria-label="Tutup menu navigasi"
              class="p-1 rounded-sm text-border-strong hover:text-on-secondary hover:bg-surface/10 cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0 shadow-sm">
              <Terminal class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Service</span>
              <span class="font-body text-label-sm text-accent truncate">Internal Ops Console</span>
            </div>
          </div>
        </div>

        <div class="px-4 pt-4 pb-2">
          <div class="px-3 py-1.5 rounded-md bg-accent/10 border border-accent/25 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Lingkungan</span>
            <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Service Mode</span>
          </div>
        </div>

        <nav class="px-2.5 py-2 flex flex-col gap-5 overflow-y-auto flex-1">
          <div class="flex flex-col gap-1">
            <span class="px-2.5 pb-1 font-label text-[11px] font-semibold text-text-muted uppercase tracking-wider">
              Operasi Layanan
            </span>
            <router-link
              v-for="item in operasiNavItems"
              :key="item.path"
              :to="item.path"
              @click="mobileMenuOpen = false"
              class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left"
              :class="[isActive(item.path) ? 'bg-accent text-on-accent font-semibold' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']"
            >
              <span class="flex items-center gap-2.5 min-w-0">
                <component :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span class="font-label text-label-md truncate">{{ item.name }}</span>
              </span>
              <span
                v-if="item.badge !== undefined"
                class="px-2 py-0.5 rounded-full font-mono text-[11px] tabular-nums shrink-0"
                :class="isActive(item.path) ? 'bg-on-accent/15 text-on-accent' : 'bg-surface/10 text-border-strong'"
              >
                {{ item.badge }}
              </span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-2.5 pb-1 font-label text-[11px] font-semibold text-text-muted uppercase tracking-wider">
              Platform & Keamanan
            </span>
            <router-link
              v-for="item in keamananNavItems"
              :key="item.path"
              :to="item.path"
              @click="mobileMenuOpen = false"
              class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left"
              :class="[isActive(item.path) ? 'bg-accent text-on-accent font-semibold' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']"
            >
              <span class="flex items-center gap-2.5 min-w-0">
                <component :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span class="font-label text-label-md truncate">{{ item.name }}</span>
              </span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-4 border-t border-surface/10">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-headline text-label-md shrink-0 overflow-hidden">
              <img
                v-if="servisStore.engineerProfile.photoUrl"
                :src="servisStore.engineerProfile.photoUrl"
                alt="Foto profil"
                class="w-full h-full object-cover"
              />
              <span v-else>{{ displayEngineerInitials }}</span>
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-label text-label-md text-on-secondary truncate">{{ displayEngineerName }}</span>
              <span class="font-body text-label-sm text-border-strong truncate">{{ displayEngineerRole }}</span>
            </div>
          </div>
          <button
            @click="handleLogout"
            type="button"
            class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0"
            aria-label="Keluar dari konsol"
            title="Keluar"
          >
            <LogOut class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>

    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 md:px-6 py-3">
        <div class="flex items-center justify-between gap-4 max-w-7xl w-full mx-auto">
          <div class="flex items-center gap-3 min-w-0">
            <button
              @click="mobileMenuOpen = true"
              type="button"
              aria-label="Buka menu navigasi"
              class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0"
            >
              <Menu class="w-4 h-4" />
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary min-w-0">
              <span class="text-text-secondary">SIMS Service</span>
              <ChevronRight class="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
              <span class="text-text-primary font-semibold truncate">{{ breadcrumbTitle }}</span>
            </nav>
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <span class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary-soft text-on-primary-soft border border-primary/20 font-label text-label-sm">
              <Server class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              Production • Tim Teknis Internal
            </span>
            <router-link
              v-if="showAddSchoolCta"
              to="/super-service/buat-admin-kop"
              class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm shadow-sm transition-colors"
            >
              <Plus class="w-4 h-4" aria-hidden="true" />
              Tambah Sekolah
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
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useServisStore } from '../stores/servis'
import {
  LayoutGrid,
  Building2,
  MonitorCheck,
  FilePlus2,
  SlidersHorizontal,
  ShieldCheck,
  UserCircle2,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Terminal,
  Server,
  Plus,
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const servisStore = useServisStore()
const mobileMenuOpen = ref(false)

const operasiNavItems = computed(() => [
  { name: 'Ringkasan', path: '/super-service', icon: LayoutGrid },
  { name: 'Sekolah', path: '/super-service/sekolah', icon: Building2, badge: servisStore.totalSchoolsCount },
  { name: 'Monitoring Akun', path: '/super-service/monitoring-akun', icon: MonitorCheck, badge: servisStore.lockedAlertCount },
  { name: 'Buat Admin & Visi-Misi', path: '/super-service/buat-admin-kop', icon: FilePlus2 },
  { name: 'Fitur & Paket', path: '/super-service/paket', icon: SlidersHorizontal },
  { name: 'Akun Superadmin', path: '/super-service/superadmin', icon: ShieldCheck },
])

const keamananNavItems = [
  { name: 'Profil Saya', path: '/super-service/keamanan', icon: UserCircle2 },
]

const routeTitles = {
  '/super-service': 'Ringkasan Layanan',
  '/super-service/sekolah': 'Manajemen Sekolah',
  '/super-service/monitoring-akun': 'Monitoring Akun Sekolah',
  '/super-service/buat-admin-kop': 'Buat Admin & Visi-Misi Sekolah',
  '/super-service/paket': 'Fitur & Paket',
  '/super-service/superadmin': 'Akun Superadmin',
  '/super-service/keamanan': 'Profil Saya',
  '/super-service/konsultasi': 'Permintaan Konsultasi',
  '/super-service/audit': 'Log Audit',
  '/super-service/kesehatan': 'Kesehatan Sistem',
}

const displayEngineerName = computed(() => authStore.user?.fullName || authStore.user?.username || servisStore.engineerProfile.name)
const displayEngineerRole = computed(() => authStore.user?.email || servisStore.engineerProfile.role)
const displayEngineerInitials = computed(() => {
  const parts = displayEngineerName.value.split(' ').filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return displayEngineerName.value.slice(0, 2).toUpperCase()
})

const breadcrumbTitle = computed(() => routeTitles[route.path] || 'Super Service')
const showAddSchoolCta = computed(() => ['/super-service', '/super-service/sekolah'].includes(route.path))

function isActive(path) {
  if (path === '/super-service') return route.path === '/super-service'
  return route.path.startsWith(path)
}

async function handleLogout() {
  await authStore.logout()
  router.push('/super-service/login')
}
</script>
