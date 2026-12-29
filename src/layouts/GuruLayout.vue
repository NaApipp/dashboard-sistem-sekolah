<template>
  <div class="min-h-screen flex bg-background">
    <div v-if="open" class="fixed inset-0 z-40 bg-secondary/50 lg:hidden" @click="open = false"></div>

    <aside aria-label="Navigasi Guru" class="fixed inset-y-0 left-0 z-50 w-64 h-[100dvh] overflow-y-auto lg:h-auto lg:overflow-visible bg-secondary text-on-secondary flex flex-col justify-between gap-4 transition-transform duration-150 shrink-0" :class="open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static'">
      <div>
        <div class="p-4 border-b border-surface/10 flex items-center justify-between gap-2">
          <div class="min-w-0 flex flex-col">
            <span class="font-headline text-title-md">SIMS Guru</span>
            <span class="text-label-sm text-accent truncate">{{ auth.schoolName }}</span>
          </div>
          <button type="button" class="lg:hidden p-1 cursor-pointer" aria-label="Tutup menu" @click="open = false">
            <X class="w-4 h-4" />
          </button>
        </div>

        <nav class="p-2 flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <span class="px-3 font-label text-label-sm text-text-muted uppercase tracking-wider">Mengajar</span>
            <router-link v-for="item in navItems.filter(i => i.section === 'Mengajar')" :key="item.path" :to="tenantPath(item.path)" @click="open = false"
              class="flex items-center gap-2 px-3 py-2.5 rounded-md text-label-md"
              :class="route.path === tenantPath(item.path) ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
              <component :is="item.icon" class="w-4 h-4 shrink-0" />
              <span>{{ item.name }}</span>
            </router-link>
          </div>

          <div class="flex flex-col gap-1">
            <span class="px-3 font-label text-label-sm text-text-muted uppercase tracking-wider">Wali Kelas (XI IPA 2)</span>
            <router-link v-for="item in navItems.filter(i => i.section === 'Wali Kelas (XI IPA 2)')" :key="item.path" :to="tenantPath(item.path)" @click="open = false"
              class="flex items-center gap-2 px-3 py-2.5 rounded-md text-label-md"
              :class="route.path === tenantPath(item.path) ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
              <component :is="item.icon" class="w-4 h-4 shrink-0" />
              <span>{{ item.name }}</span>
            </router-link>
          </div>
        </nav>
      </div>

      <div class="p-4 border-t border-surface/10 flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">RD</div>
        <div class="min-w-0 flex flex-col flex-1">
          <span class="text-label-md font-semibold text-on-secondary truncate">Ratna Dewi, S.Pd</span>
          <span class="text-label-sm text-border-strong truncate">Matematika • Wali XI IPA 2</span>
        </div>
        <button type="button" class="p-2 rounded-md hover:bg-surface/10 cursor-pointer text-border-strong hover:text-on-secondary" aria-label="Keluar" @click="logout">
          <LogOut class="w-4 h-4" />
        </button>
      </div>
    </aside>

    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface border-b border-border px-4 md:px-6 py-3 flex items-center gap-3">
        <button type="button" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-border cursor-pointer" aria-label="Buka menu" @click="open = true">
          <Menu class="w-4 h-4" />
        </button>
        <span class="text-text-primary font-medium truncate">{{ pageTitle }}</span>
      </header>
      <main class="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full"><router-view /></main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { tenantPath } from '../router/tenant'
import { LayoutDashboard, CalendarDays, CalendarCheck, BookOpen, NotebookPen, Megaphone, Users, Menu, X, LogOut } from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const open = ref(false)

const navItems = [
  { name: 'Dashboard', path: '/guru/dasbor', icon: LayoutDashboard, section: 'Mengajar' },
  { name: 'Jadwal Mengajar', path: '/guru/jadwal', icon: CalendarDays, section: 'Mengajar' },
  { name: 'Absensi', path: '/guru/absensi', icon: CalendarCheck, section: 'Mengajar' },
  { name: 'Nilai', path: '/guru/nilai', icon: BookOpen, section: 'Mengajar' },
  { name: 'Jurnal', path: '/guru/jurnal', icon: NotebookPen, section: 'Mengajar' },
  { name: 'Pengumuman', path: '/guru/pengumuman', icon: Megaphone, section: 'Mengajar' },
  { name: 'Ringkasan & Catatan', path: '/guru/walikelas', icon: Users, section: 'Wali Kelas (XI IPA 2)' },
]
const pageTitle = computed(() => navItems.find((i) => tenantPath(i.path) === route.path)?.name || 'Guru')

function logout() {
  auth.logout()
  router.push(tenantPath('/auth/login'))
}
</script>