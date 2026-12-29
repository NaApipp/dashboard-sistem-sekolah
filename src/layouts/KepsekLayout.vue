<template>
  <div class="min-h-[1024px] flex bg-background">
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden"
      @click="mobileMenuOpen = false"
    ></div>

    <aside
      aria-label="Navigasi Kepala Sekolah"
      class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0"
      :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static'"
    >
      <div class="flex flex-col">
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            </div>
            <button
              @click="mobileMenuOpen = false"
              type="button"
              aria-label="Tutup menu"
              class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary hover:bg-surface/10 cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Layers class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS</span>
              <span class="font-body text-label-sm text-accent truncate">{{ schoolName }}</span>
            </div>
          </div>
        </div>

        <div class="px-4 pt-4 pb-1">
          <div class="px-3 py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Akses</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm">Kepala Sekolah</span>
          </div>
        </div>

        <nav class="px-2 py-2 flex flex-col gap-4">
          <div v-for="group in navGroups" :key="group.section" class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">
              {{ group.section }}
            </span>
            <router-link
              v-for="item in group.items"
              :key="item.to"
              :to="tenantPath(item.to)"
              @click="mobileMenuOpen = false"
              class="flex items-center justify-between gap-2 px-2.5 py-2 rounded-md transition-colors text-left"
              :class="[
                isActive(item.to)
                  ? 'bg-primary text-on-primary'
                  : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary'
              ]"
            >
              <span class="flex items-center gap-2 min-w-0">
                <component :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span class="font-label text-label-md truncate">{{ item.label }}</span>
              </span>
              <span
                v-if="item.badge"
                class="px-1.5 py-0.5 rounded-full font-mono text-[11px] shrink-0"
                :class="isActive(item.to) ? 'bg-surface/20 text-on-primary' : 'bg-surface/10 text-accent'"
              >
                {{ item.badge }}
              </span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-4 border-t border-surface/10 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-sm shrink-0">
            {{ authStore.displayInitials }}
          </span>
          <div class="min-w-0 flex flex-col">
            <span class="font-label text-label-md text-on-secondary truncate">{{ authStore.displayName }}</span>
            <span class="font-body text-label-sm text-border-strong truncate">Kepala Sekolah</span>
          </div>
        </div>
        <button
          @click="logout"
          type="button"
          class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0"
          aria-label="Keluar"
        >
          <LogOut class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </aside>

    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 md:px-6 py-3">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <button
              @click="mobileMenuOpen = true"
              type="button"
              aria-label="Buka menu"
              class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border hover:bg-surface-subtle cursor-pointer shrink-0"
            >
              <Menu class="w-4 h-4" />
            </button>
            <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary">
              <span>SIMS</span>
              <ChevronRight class="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
              <span class="text-text-primary font-medium">{{ pageTitle }}</span>
            </nav>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <div class="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-surface-subtle border border-border">
              <Calendar class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <select
                aria-label="Tahun Ajaran"
                class="bg-transparent border-0 p-0 pr-5 font-label text-label-sm text-text-primary focus:ring-0 cursor-pointer"
              >
                <option selected>TA 2026/2027 • Ganjil</option>
                <option>TA 2025/2026 • Genap</option>
              </select>
            </div>
            <span class="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm">
              <Lock class="w-3 h-3" aria-hidden="true" /> Mode Baca Saja
            </span>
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
import { tenantPath } from '../router/tenant'
import {
  LayoutDashboard,
  FileCheck2,
  BookOpenCheck,
  ClipboardCheck,
  CalendarCheck2,
  BarChart3,
  Megaphone,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Calendar,
  Lock,
  Layers
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const schoolName = computed(() => authStore.schoolName)
const currentRoute = computed(() => route.path)

const navGroups = [
  {
    section: 'Utama',
    items: [
      { label: 'Dashboard', to: '/kepsek/dasbor', title: 'Dashboard Kepala Sekolah', icon: LayoutDashboard },
    ],
  },
  {
    section: 'Akademik & Validasi',
    items: [
      { label: 'Validasi E-Rapor', to: '/kepsek/e-rapor', title: 'Validasi & Pengesahan E-Rapor', icon: FileCheck2, badge: '4' },
      { label: 'Capaian Nilai', to: '/kepsek/nilai', title: 'Ringkasan Capaian Nilai Akademik', icon: BarChart3 },
    ],
  },
  {
    section: 'Monitoring',
    items: [
      { label: 'Jurnal Mengajar', to: '/kepsek/jurnal-mengajar', title: 'Monitoring Jurnal Mengajar', icon: BookOpenCheck, badge: '14' },
      { label: 'Kelengkapan Guru', to: '/kepsek/kelengkapan', title: 'Monitoring Kelengkapan Guru', icon: ClipboardCheck, badge: '5' },
      { label: 'Kehadiran', to: '/kepsek/kehadiran', title: 'Ringkasan Kehadiran Sekolah', icon: CalendarCheck2 },
      { label: 'Monitoring Pengumuman', to: '/kepsek/pengumuman', title: 'Monitoring Pengumuman', icon: Megaphone, badge: '1' },
    ],
  },
]

const allNavItems = navGroups.flatMap((group) => group.items)

function isActive(subPath) {
  return currentRoute.value === tenantPath(subPath)
}

const pageTitle = computed(() => {
  const matched = allNavItems.find((item) => isActive(item.to))
  return matched ? matched.title : 'Dashboard Kepala Sekolah'
})

function logout() {
  authStore.logout()
  router.push(tenantPath('/auth/login'))
}
</script>