<template>
  <div class="space-y-6">
    <div v-if="!auth.hasSecurityPin" class="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <p class="font-label text-label-md text-amber-900">Security PIN Belum Diatur</p>
          <p class="text-body-sm text-amber-700">Demi keamanan akun dan pemulihan sandi, silakan atur Security PIN Anda di bawah ini.</p>
        </div>
      </div>
    </div>

    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-6">
      <SecurityPinForm />

      <hr class="border-border">

      <h2 class="text-headline-md font-headline text-text-primary">Profil Saya & Kartu Pelajar</h2>
      <p class="text-body-md text-text-secondary">Informasi data diri dan kartu tanda pelajar digital.</p>
      
      <div v-if="loading" class="text-center py-12 text-text-secondary">Memuat profil...</div>
      <div v-else-if="error" class="p-4 rounded-lg bg-red-50 text-error">{{ error }}</div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-6 rounded-xl bg-surface-subtle border border-border space-y-4">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-2xl">
              {{ initials }}
            </div>
            <div>
              <h3 class="text-title-lg font-bold text-text-primary">{{ profile?.name || auth.displayName || 'Nadia Putri' }}</h3>
              <p class="text-body-sm text-text-secondary">NISN: {{ profile?.nisn || '0084921034' }}</p>
            </div>
          </div>
          <div class="space-y-2 pt-2 border-t border-border text-sm">
            <div class="flex justify-between"><span class="text-text-secondary">Kelas:</span><span class="font-semibold text-text-primary">XI IPA 2</span></div>
            <div class="flex justify-between"><span class="text-text-secondary">Email:</span><span class="font-semibold text-text-primary">{{ profile?.email || 'nadia@student.sch.id' }}</span></div>
            <div class="flex justify-between"><span class="text-text-secondary">Status:</span><span class="font-semibold text-success">Aktif</span></div>
          </div>
        </div>

        <div class="p-6 rounded-xl bg-gradient-to-br from-primary to-blue-800 text-on-primary border border-border space-y-6 shadow-md flex flex-col justify-between">
          <div class="flex justify-between items-center">
            <span class="font-label text-sm uppercase tracking-wider text-blue-100">Kartu Pelajar Digital</span>
            <span class="px-2.5 py-0.5 rounded-full bg-white/20 text-xs">SMA Negeri 1 Nusantara</span>
          </div>
          <div class="space-y-1">
            <h4 class="text-title-lg font-bold">{{ profile?.name || auth.displayName || 'Nadia Putri' }}</h4>
            <p class="font-mono text-sm text-blue-100">NISN: {{ profile?.nisn || '0084921034' }}</p>
          </div>
          <div class="flex justify-between items-end pt-4 border-t border-white/20 text-xs text-blue-100">
            <span>Kelas XI IPA 2</span>
            <span class="font-mono">VALID</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { getStudentPortal } from '../../services/api/siswaPortal'
import SecurityPinForm from '../../components/SecurityPinForm.vue'

const auth = useAuthStore()
const profile = ref(null)
const loading = ref(true)
const error = ref('')

const initials = computed(() => {
  const name = profile.value?.name || auth.displayName || 'NP'
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
})

onMounted(async () => {
  try {
    const res = await getStudentPortal()
    const data = res.data || res
    profile.value = data.profile || data
  } catch (err) {
    error.value = err.message || 'Gagal memuat profil.'
  } finally {
    loading.value = false
  }
})
</script>
