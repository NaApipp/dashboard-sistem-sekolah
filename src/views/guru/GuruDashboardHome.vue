<template>
  <div class="space-y-6">
    <div v-if="!auth.hasSecurityPin" class="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <p class="font-label text-label-md text-amber-900">Security PIN Belum Diatur</p>
          <p class="text-body-sm text-amber-700">Demi keamanan akun dan pemulihan sandi, silakan atur Security PIN Anda.</p>
        </div>
      </div>
      <button @click="showModal = true" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-label text-label-sm shadow-sm hover:bg-amber-700">Atur PIN Sekarang</button>
    </div>

    <!-- Modal Atur PIN -->
    <div v-if="showModal" class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-surface rounded-xl border border-border p-6 max-w-lg w-full shadow-xl space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-title-md font-headline">Atur Security PIN</h2>
          <button @click="showModal = false" class="text-text-secondary hover:text-text-primary text-xl">✕</button>
        </div>
        <SecurityPinForm />
      </div>
    </div>

    <h3 class="text-headline-md font-display">Dasbor Guru & Wali Kelas</h3>
    <div class="bg-surface p-6 rounded-xl border border-border">Jadwal mengajar hari ini dan informasi kelas perwalian.</div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../stores/auth'
import SecurityPinForm from '../../components/SecurityPinForm.vue'

const auth = useAuthStore()
const showModal = ref(false)
</script>
