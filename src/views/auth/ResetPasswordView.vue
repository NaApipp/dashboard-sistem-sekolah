<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-4 lg:p-6">
    <main class="w-full max-w-xl mx-auto bg-surface rounded-2xl border border-border shadow-xl p-8 space-y-6">
      <div class="text-center space-y-2">
        <h2 class="font-headline text-headline-md text-text-primary">Atur Ulang Kata Sandi</h2>
        <p class="text-body-sm text-on-surface-subtle">Masukkan kata sandi baru untuk akun SIMS Anda.</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div v-if="success" class="p-3 rounded-lg bg-success-soft text-on-success-soft text-body-sm">
          Kata sandi berhasil diperbarui. Mengarahkan ke halaman masuk...
        </div>

        <div class="space-y-1.5">
          <label class="block text-label-md text-text-primary">Password Baru</label>
          <input v-model="password" type="password" required placeholder="Minimal 8 karakter" class="w-full px-4 py-2.5 rounded-lg border border-border bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
        </div>

        <button type="submit" class="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg shadow-sm">
          Simpan Kata Sandi Baru
        </button>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const password = ref('')
const success = ref(false)

function handleSubmit() {
  if (password.value.length < 8) {
    alert('Password minimal 8 karakter')
    return
  }
  success.value = true
  setTimeout(() => {
    router.push('/auth/login')
  }, 1500)
}
</script>
