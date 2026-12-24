<template>
  <div class="p-8"><h1 class="text-2xl font-bold">Admin Servis Dashboard</h1><button @click="logout" class="mt-4 px-4 py-2 bg-red-600 text-white rounded">Keluar</button></div>
</template>
<script setup>
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
function logout() { auth.logout(); router.push('/auth/login') }
</script>
