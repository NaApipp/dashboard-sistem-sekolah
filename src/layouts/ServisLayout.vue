<template>
  <div class="min-h-[1024px] flex bg-background">
    <div v-if="mobileMenuOpen" class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden" @click="mobileMenuOpen = false"></div>

    <aside aria-label="Navigasi SIMS Service Console" class="fixed inset-y-0 left-0 z-50 w-64 min-h-[1024px] bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0" :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static'">
      <div class="flex flex-col">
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
            <div class="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0 shadow-sm">
              <Terminal class="w-5 h-5" aria-hidden="true" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Service</span>
              <span class="font-body text-label-sm text-accent truncate">Internal Ops Console</span>
            </div>
          </div>
        </div>

        <div class="px-4 pt-4 pb-1">
          <div class="px-3 py-1.5 rounded-md bg-accent/10 border border-accent/25 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Lingkungan</span>
            <span class="px-2 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">Service Mode</span>
          </div>
        </div>

        <nav class="px-2 py-2 flex flex-col gap-4 overflow-y-auto max-h-[calc(1024px-220px)]">
          <div class="flex flex-col gap-1">
            <span class="px-2 font-label text-label-sm text-text-muted uppercase tracking-wider">Operasi Layanan</span>
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              @click="mobileMenuOpen = false"
              class="w-full flex items-center justify-between px-2.5 py-2 rounded-md transition-colors text-left"
              :class="[currentRoute === item.path ? 'bg-accent text-on-accent' : 'text-border-strong hover:bg-surface/10 hover:text-on-secondary']"
            >
              <span class="flex items-center gap-2">
                <component :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span class="font-label text-label-md">{{ item.name }}</span>
              </span>
              <span v-if="item.badge" class="px-2 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-mono-sm tabular-nums">{{ item.badge }}</span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-4 border-t border-surface/10">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-headline text-label-md shrink-0">
              AR
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-label text-label-md text-on-secondary truncate">Arif Rahman</span>
              <span class="font-body text-label-sm text-border-strong truncate">Platform Ops Lead</span>
            </div>
          </div>
          <button @click="handleLogout" type="button" class="p-2 rounded-md text-border-strong hover:bg-surface/10 hover:text-on-secondary cursor-pointer shrink-0" aria-label="Keluar">
            <LogOut class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>

    <div class="flex-1 min-w-0 flex flex-col">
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
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-soft text-on-accent-soft border border-accent/30 font-label text-label-sm">
              <Activity class="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              System Operational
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
import {
  LayoutDashboard,
  Building2,
  Users,
  Package,
  MessageSquare,
  FileText,
  Activity,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Terminal
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const navItems = [
  { name: 'Ringkasan', path: '/servis', icon: LayoutDashboard },
  { name: 'Sekolah', path: '/servis/sekolah', icon: Building2, badge: '142' },
  { name: 'Fitur & Paket', path: '/servis/paket', icon: Package },
  { name: 'Akun Superadmin', path: '/servis/superadmin', icon: Users },
  { name: 'Permintaan Konsultasi', path: '/servis/konsultasi', icon: MessageSquare, badge: '5' },
  { name: 'Log Audit', path: '/servis/audit', icon: FileText },
  { name: 'Kesehatan Sistem', path: '/servis/kesehatan', icon: Activity },
  { name: 'Keamanan Akun Saya', path: '/servis/keamanan', icon: Shield },
]

const currentRoute = computed(() => route.path)
const pageTitle = computed(() => navItems.find(i => i.path === route.path)?.name || 'Admin Servis')

function handleLogout() {
  authStore.logout()
  const slug = localStorage.getItem('sims_current_slug') || 'sma-testing'
  router.push(`/${slug}/auth/login`)
}
</script>
