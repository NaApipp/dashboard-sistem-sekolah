<template>
  <div class="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 class="text-center text-headline-md text-text-primary font-display">Reset Kata Sandi</h2>
    </div>
    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-surface py-8 px-4 shadow-sm border border-border sm:rounded-xl sm:px-10">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Kata Sandi Baru</label>
            <input v-model="password" type="password" required class="w-full rounded-lg border border-border px-3 py-2 text-body-md">
          </div>
          <button type="submit" class="w-full py-2.5 bg-primary text-on-primary rounded-lg font-medium">Simpan Kata Sandi Baru</button>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { http } from '../../services/http'
const password = ref('')
const router = useRouter()
async function handleSubmit() {
  await http('/api/auth/reset-password', { method: 'POST', body: JSON.stringify({ password: password.value }) })
  router.push('/auth/login')
}
</script>
