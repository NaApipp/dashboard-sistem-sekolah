<template>
  <div class="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 class="text-center text-headline-md text-text-primary font-display">Lupa Kata Sandi</h2>
      <p class="mt-2 text-center text-body-sm text-text-secondary">Masukkan email Anda untuk menerima tautan pemulihan.</p>
    </div>
    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-surface py-8 px-4 shadow-sm border border-border sm:rounded-xl sm:px-10">
        <div v-if="successMessage" class="mb-4 bg-success/10 border border-success/20 text-success text-body-sm p-3 rounded-lg">
          {{ successMessage }}
        </div>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-label-sm text-text-primary mb-1">Email</label>
            <input v-model="email" type="email" required class="w-full rounded-lg border border-border px-3 py-2 text-body-md">
          </div>
          <button type="submit" class="w-full py-2.5 bg-primary text-on-primary rounded-lg font-medium">Kirim Tautan Pemulihan</button>
        </form>
        <div class="mt-4 text-center">
          <router-link to="/auth/login" class="text-body-sm text-primary hover:underline">Kembali ke Masuk</router-link>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { http } from '../../services/http'
const email = ref('')
const successMessage = ref('')
async function handleSubmit() {
  await http('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email: email.value }) })
  successMessage.value = 'Tautan pemulihan telah dikirim ke email Anda.'
}
</script>
