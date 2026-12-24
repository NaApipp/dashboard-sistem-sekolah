<template>
  <div class="min-h-screen bg-background flex flex-col">
    <header class="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      <div class="font-display font-bold text-lg text-primary">SIMS Guru & Wali Kelas</div>
      <button @click="logout" class="text-error text-body-sm font-medium">Keluar</button>
    </header>
    <main class="flex-1 p-6 max-w-7xl mx-auto w-full"><router-view /></main>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
const router = useRouter()
function logout() { auth.logout(); router.push('/auth/login') }
</script>
