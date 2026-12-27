<template>
  <div class="min-h-screen bg-background flex flex-col">
    <header class="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-2">
          <span class="font-display font-bold text-lg text-primary">{{ auth.schoolName }}</span>
          <span class="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">Guru & Wali Kelas</span>
        </div>
        <nav class="hidden md:flex items-center gap-4 text-body-sm font-medium">
          <router-link :to="tenantPath('/guru/dasbor')" class="text-text-primary hover:text-primary">Dashboard</router-link>
          <router-link :to="tenantPath('/guru/jadwal')" class="text-text-primary hover:text-primary">Jadwal</router-link>
          <router-link :to="tenantPath('/guru/absensi')" class="text-text-primary hover:text-primary">Absensi</router-link>
          <router-link :to="tenantPath('/guru/nilai')" class="text-text-primary hover:text-primary">Nilai</router-link>
          <router-link :to="tenantPath('/guru/jurnal')" class="text-text-primary hover:text-primary">Jurnal</router-link>
          <router-link :to="tenantPath('/guru/pengumuman')" class="text-text-primary hover:text-primary">Pengumuman</router-link>
        </nav>
      </div>
      <div class="flex items-center gap-4">
        <span class="text-body-sm font-medium text-text-primary">{{ auth.displayName }}</span>
        <button @click="logout" class="text-error text-body-sm font-medium cursor-pointer">Keluar</button>
      </div>
    </header>
    <main class="flex-1 p-6 max-w-7xl mx-auto w-full"><router-view /></main>
  </div>
</template>
<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { tenantPath } from '../router/tenant'
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
function logout() { auth.logout(); router.push(tenantPath('/auth/login')) }
</script>
