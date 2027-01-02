<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-4 lg:p-6">
    <main class="w-full max-w-xl mx-auto bg-surface rounded-2xl border border-border shadow-xl p-8 space-y-6">
      <div class="text-center space-y-2">
        <h2 class="font-headline text-headline-md text-text-primary">Ganti Password Pertama Kali</h2>
        <p class="text-body-sm text-on-surface-subtle">Wajib mengganti sandi awal (6 digit ddmmyy) ke sandi baru.</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div v-if="errorMessage" class="p-3 rounded-lg bg-red-50 border border-red-200 text-error text-body-sm">
          {{ errorMessage }}
        </div>
        <div v-if="success" class="p-3 rounded-lg bg-success-soft text-on-success-soft text-body-sm">
          Kata sandi berhasil diperbarui. Silakan masuk kembali dengan kata sandi baru.
        </div>

        <div class="space-y-1.5">
          <label class="block text-label-md text-text-primary">Password Lama (Saat Ini)</label>
          <input v-model="form.currentPassword" type="password" required placeholder="6 digit ddmmyy" class="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
        </div>

        <div class="space-y-1.5">
          <label class="block text-label-md text-text-primary">Password Baru</label>
          <input v-model="form.newPassword" type="password" required placeholder="6 digit ddmmyy / baru" class="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
        </div>

        <button type="submit" :disabled="loading" class="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg shadow-sm disabled:opacity-50">
          {{ loading ? 'Memproses...' : 'Simpan & Masuk Kembali' }}
        </button>
      </form>
    </main>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { http, getActiveSchoolSlug } from '../../services/http'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const slug = computed(() => {
  const raw = route.params.schoolSlug
  return (Array.isArray(raw) ? raw[0] : raw) || getActiveSchoolSlug()
})

const form = reactive({
  currentPassword: '',
  newPassword: ''
})
const loading = ref(false)
const success = ref(false)
const errorMessage = ref('')

async function handleSubmit() {
  if (!form.currentPassword || !form.newPassword) {
    errorMessage.value = 'Mohon lengkapi password lama dan baru.'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    await http('/auth/first-login-change', {
      method: 'POST',
      body: JSON.stringify({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      })
    })

    success.value = true
    const activeSlug = slug.value
    auth.clearAuthState(activeSlug)
    setTimeout(() => {
      router.replace(`/${activeSlug}/auth/login`)
    }, 1500)
  } catch (err) {
    errorMessage.value = err.message || 'Gagal memperbarui kata sandi.'
  } finally {
    loading.value = false
  }
}
</script>

