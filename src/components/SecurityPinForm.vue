<template>
  <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
    <div>
      <h2 class="text-title-md font-headline text-text-primary">Keamanan & Security PIN</h2>
      <p class="text-body-sm text-text-secondary">Atur Security PIN 4-32 karakter untuk pemulihan akun dan verifikasi.</p>
    </div>

    <div v-if="successMsg" class="p-3 bg-success-soft text-on-success-soft rounded-lg text-sm font-medium">{{ successMsg }}</div>
    <div v-if="errorMsg" class="p-3 bg-error-soft text-on-error-soft rounded-lg text-sm font-medium">{{ errorMsg }}</div>

    <form @submit.prevent="handleSubmit" class="space-y-4 max-w-xl">
      <div>
        <label class="block font-label text-label-sm text-text-primary mb-1">Password Saat Ini</label>
        <input v-model="form.currentPassword" type="password" required placeholder="Masukkan password saat ini..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary">
      </div>
      <div>
        <label class="block font-label text-label-sm text-text-primary mb-1">Security PIN Baru (4-32 Karakter)</label>
        <input v-model="form.securityPin" type="password" required minlength="4" maxlength="32" placeholder="Masukkan Security PIN baru..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary font-mono">
        <p class="text-xs text-text-secondary mt-1">Gunakan kombinasi angka atau huruf rahasia (4-32 karakter). Jangan catat atau simpan di tempat umum.</p>
      </div>
      <button type="submit" :disabled="loading" class="px-4 py-2 bg-primary text-on-primary rounded-lg font-label text-label-md shadow-sm disabled:opacity-50">
        {{ loading ? 'Menyimpan...' : 'Simpan Security PIN' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { setSecurityPin } from '../services/api/auth'

const form = reactive({
  currentPassword: '',
  securityPin: ''
})

const loading = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

async function handleSubmit() {
  loading.value = true
  successMsg.value = ''
  errorMsg.value = ''
  try {
    await setSecurityPin({
      currentPassword: form.currentPassword,
      securityPin: form.securityPin
    })
    successMsg.value = 'Security PIN berhasil diatur.'
    form.currentPassword = ''
    form.securityPin = ''
  } catch (err) {
    errorMsg.value = err.message || 'Gagal mengatur Security PIN.'
  } finally {
    loading.value = false
  }
}
</script>
