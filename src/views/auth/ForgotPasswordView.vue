<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-6">
    <main class="w-full max-w-md mx-auto bg-surface rounded-2xl border border-border shadow-xl p-8 space-y-6">
      <div class="text-center space-y-2">
        <h1 class="text-headline-md font-display text-text-primary">Pemulihan Password</h1>
        <p class="text-body-sm text-text-secondary">Masukkan identifier (email/username), Security PIN, dan password baru (6 digit angka).</p>
      </div>

      <div v-if="successMsg" class="p-3 bg-success-soft text-on-success-soft rounded-lg text-sm font-medium text-center">{{ successMsg }}</div>
      <div v-if="errorMsg" class="p-3 bg-error-soft text-on-error-soft rounded-lg text-sm font-medium text-center">{{ errorMsg }}</div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block font-label text-label-sm text-text-primary mb-1">Identifier (Email / Username)</label>
          <input v-model="form.identifier" type="text" required placeholder="Contoh: guru@sekolah.sch.id..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary">
        </div>
        <div>
          <label class="block font-label text-label-sm text-text-primary mb-1">Security PIN</label>
          <input v-model="form.securityPin" type="password" required placeholder="Masukkan Security PIN Anda..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary font-mono">
        </div>
        <div>
          <label class="block font-label text-label-sm text-text-primary mb-1">Password Baru (6 Digit Angka)</label>
          <input v-model="form.newPassword" type="password" required maxlength="6" pattern="[0-9]{6}" placeholder="Contoh: 123456..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary font-mono">
        </div>
        <div>
          <label class="block font-label text-label-sm text-text-primary mb-1">Konfirmasi Password Baru</label>
          <input v-model="form.confirmPassword" type="password" required maxlength="6" placeholder="Ulangi 6 digit password..." class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-text-primary font-mono">
        </div>

        <button type="submit" :disabled="loading" class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-md shadow-sm disabled:opacity-50">
          {{ loading ? 'Memproses...' : 'Reset Password' }}
        </button>
      </form>

      <div class="text-center pt-2">
        <router-link :to="tenantPath('/auth/login')" class="text-primary font-label text-label-sm hover:underline">Kembali ke Halaman Masuk</router-link>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { forgotPassword } from '../../services/api/auth'
import { tenantPath } from '../../router/tenant'

const router = useRouter()
const route = useRoute()

const form = reactive({
  identifier: '',
  securityPin: '',
  newPassword: '',
  confirmPassword: ''
})

const loading = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

async function handleSubmit() {
  errorMsg.value = ''
  successMsg.value = ''

  if (form.newPassword !== form.confirmPassword) {
    errorMsg.value = 'Konfirmasi password baru tidak cocok.'
    return
  }

  if (!/^\d{6}$/.test(form.newPassword)) {
    errorMsg.value = 'Password baru harus tepat 6 digit angka.'
    return
  }

  loading.value = true
  try {
    await forgotPassword({
      identifier: form.identifier,
      securityPin: form.securityPin,
      newPassword: form.newPassword
    })
    successMsg.value = 'Password berhasil direset. Mengarahkan ke halaman masuk...'
    setTimeout(() => {
      const slug = route.params.schoolSlug || localStorage.getItem('sims_current_slug') || 'sma-testing'
      router.push(`/${slug}/auth/login`)
    }, 1500)
  } catch (err) {
    if (err.code === 'INVALID_CREDENTIALS') {
      errorMsg.value = 'Kredensial atau PIN tidak valid.'
    } else if (err.code === 'ACCOUNT_INACTIVE') {
      errorMsg.value = 'Akun anda nonaktif.'
    } else if (err.code === 'SECURITY_PIN_NOT_SET') {
      errorMsg.value = 'Security PIN belum diatur. Silakan hubungi admin sekolah.'
    } else {
      errorMsg.value = err.message || 'Gagal mereset password.'
    }
  } finally {
    loading.value = false
  }
}
</script>
