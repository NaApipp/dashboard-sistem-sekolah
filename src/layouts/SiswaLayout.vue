<template>
  <div class="min-h-screen bg-background flex flex-col">
    <div v-if="mobileMenuOpen" class="fixed inset-0 z-40 bg-secondary/50 backdrop-blur-sm lg:hidden" @click="mobileMenuOpen = false"></div>

    <!-- Student Sidebar matching desain/sims_siswa_dashboard_portal_akademik/code.html -->
    <aside aria-label="Navigasi Portal Siswa" class="fixed inset-y-0 left-0 z-50 w-64 min-h-screen bg-secondary text-on-secondary flex flex-col justify-between border-r border-border/15 transition-transform duration-150 ease-out shrink-0" :class="mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:static'">
      <div class="flex flex-col">
        <div class="px-4 pt-4 pb-3 border-b border-surface/10 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <button @click="mobileMenuOpen = false" type="button" aria-label="Tutup menu" class="lg:hidden p-1 rounded-sm text-border-strong hover:text-on-secondary cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <GraduationCap class="w-5 h-5" />
            </div>
            <div class="min-w-0 flex flex-col">
              <span class="font-headline text-title-md text-on-secondary tracking-tight">SIMS Siswa</span>
              <span class="font-body text-label-sm text-accent truncate">{{ auth.schoolName || 'SMA Negeri 1 Nusantara' }}</span>
            </div>
          </div>
        </div>

        <div class="px-4 pt-4 pb-1">
          <div class="px-3 py-1.5 rounded-md bg-surface/5 border border-surface/10 flex items-center justify-between">
            <span class="font-label text-label-sm text-border-strong">Kelas</span>
            <span class="px-2 py-0.5 rounded-full bg-primary/20 text-accent font-label text-label-sm">XI IPA 2</span>
          </div>
        </div>

        <nav class="px-2 py-2 flex flex-col gap-1">
          <router-link :to="tenantPath('/siswa/portal')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/portal') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <LayoutDashboard class="w-4 h-4 shrink-0" /><span>Dashboard</span>
          </router-link>
          <router-link :to="tenantPath('/siswa/jadwal')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/jadwal') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <CalendarDays class="w-4 h-4 shrink-0" /><span>Jadwal Pelajaran</span>
          </router-link>
          <router-link :to="tenantPath('/siswa/absensi')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/absensi') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <CalendarCheck class="w-4 h-4 shrink-0" /><span>Absensi Saya</span>
          </router-link>
          <router-link :to="tenantPath('/siswa/nilai')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/nilai') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <BookOpen class="w-4 h-4 shrink-0" /><span>Nilai Saya</span>
          </router-link>
          <router-link :to="tenantPath('/siswa/e-rapor')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/e-rapor') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <Award class="w-4 h-4 shrink-0" /><span>E-Rapor <span class="text-xs px-1.5 py-0.2 rounded bg-surface/10 text-accent ml-auto">Segera hadir</span></span>
          </router-link>
          <router-link :to="tenantPath('/siswa/pengumuman')" @click="mobileMenuOpen = false" class="flex items-center justify-between px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/pengumuman') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <span class="flex items-center gap-2"><Megaphone class="w-4 h-4 shrink-0" /><span>Pengumuman</span></span>
            <span class="px-2 py-0.5 rounded-full bg-primary text-on-primary font-mono text-xs">3</span>
          </router-link>
          <router-link :to="tenantPath('/siswa/profil')" @click="mobileMenuOpen = false" class="flex items-center gap-2 px-3 py-2.5 rounded-md font-label text-label-md" :class="route.path.includes('/profil') ? 'bg-primary text-on-primary' : 'text-border-strong hover:bg-surface/10'">
            <UserCircle class="w-4 h-4 shrink-0" /><span>Profil Saya</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 border-t border-surface/10 flex items-center gap-2">
        <span class="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center font-label text-label-sm shrink-0">NP</span>
        <div class="min-w-0 flex flex-col">
          <span class="font-label text-label-md text-on-secondary truncate">{{ auth.displayName || 'Nadia Putri' }}</span>
          <span class="font-body text-label-sm text-border-strong truncate">Siswa • XI IPA 2</span>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 min-w-0 flex flex-col">
      <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border px-4 md:px-6 py-3">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <button @click="mobileMenuOpen = true" type="button" aria-label="Buka menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface text-text-secondary border border-border cursor-pointer shrink-0">
              <Menu class="w-4 h-4" />
            </button>
            <div class="flex flex-col min-w-0">
              <span class="font-headline text-title-md text-text-primary truncate">Halo, {{ auth.displayName || 'Nadia Putri Pratama' }}</span>
              <span class="font-body text-label-sm text-text-secondary truncate">Kelas XI IPA 2 • Wali Kelas: Ratna Dewi, S.Pd</span>
            </div>
          </div>
          <button @click="logout" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface text-error font-label text-label-sm hover:bg-surface-subtle cursor-pointer">
            <LogOut class="w-4 h-4" /> <span>Keluar</span>
          </button>
        </div>
      </header>

      <main class="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto flex flex-col gap-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { tenantPath } from '../router/tenant'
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
  LogOut
} from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const mobileMenuOpen = ref(false)

function logout() {
  auth.logout()
  router.push(tenantPath('/auth/login'))
}
</script>
