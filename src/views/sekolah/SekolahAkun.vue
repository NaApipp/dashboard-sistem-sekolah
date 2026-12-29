<template>
  <div class="flex flex-col gap-gutter-lg max-w-4xl mx-auto w-full">
    <!-- Header Profil -->
    <div class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex items-center gap-4">
      <span class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-title-lg shrink-0">
        {{ initials }}
      </span>
      <div class="min-w-0">
        <h1 class="font-headline text-headline-md text-text-primary truncate">
          {{ profile.nama }}
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          {{ profile.jabatan }} • NIP {{ profile.nip }}
        </p>
      </div>
    </div>

    <!-- Form Informasi Akun Operator -->
    <form
      @submit.prevent="saveProfile"
      class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm space-y-4"
    >
      <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
        Informasi Akun Operator
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label for="profil-nama" class="block font-label text-label-sm text-text-secondary mb-1">
            Nama Lengkap
          </label>
          <input
            id="profil-nama"
            v-model.trim="profile.nama"
            type="text"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>
        <div>
          <label for="profil-email" class="block font-label text-label-sm text-text-secondary mb-1">
            Email
          </label>
          <input
            id="profil-email"
            v-model.trim="profile.email"
            type="email"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>
      </div>
      <div class="flex justify-end pt-2 border-t border-border">
        <button
          type="submit"
          class="px-5 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md cursor-pointer transition-colors"
        >
          Perbarui Profil
        </button>
      </div>
    </form>

    <!-- Keamanan & Security PIN (tetap dipertahankan) -->
    <form
      @submit.prevent="saveSecurityPin"
      class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm space-y-4"
    >
      <div>
        <h2 class="font-headline text-title-md text-text-primary">
          Keamanan &amp; Security PIN
        </h2>
        <p class="font-body text-body-sm text-text-secondary mt-0.5">
          Atur Security PIN 4-32 karakter untuk pemulihan akun dan verifikasi.
        </p>
      </div>

      <div class="space-y-4">
        <div>
          <label for="current-password" class="block font-label text-label-sm text-text-secondary mb-1">
            Password Saat Ini
          </label>
          <input
            id="current-password"
            v-model="pinForm.currentPassword"
            type="password"
            required
            autocomplete="current-password"
            placeholder="Masukkan password saat ini..."
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>

        <div>
          <label for="new-security-pin" class="block font-label text-label-sm text-text-secondary mb-1">
            Security PIN Baru (4-32 Karakter)
          </label>
          <input
            id="new-security-pin"
            v-model="pinForm.newPin"
            type="password"
            required
            minlength="4"
            maxlength="32"
            autocomplete="new-password"
            placeholder="Masukkan Security PIN baru..."
            class="w-full rounded-md border-border font-mono text-body-sm text-text-primary"
          >
          <p class="font-body text-body-sm text-text-secondary mt-1.5">
            Gunakan kombinasi angka atau huruf rahasia (4-32 karakter). Jangan catat atau simpan di tempat umum.
          </p>
          <p v-if="pinError" class="font-label text-label-sm text-error mt-1">
            {{ pinError }}
          </p>
        </div>
      </div>

      <div class="pt-1">
        <button
          type="submit"
          :disabled="isSavingPin"
          class="px-5 py-2.5 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md disabled:opacity-60 cursor-pointer transition-colors"
        >
          {{ isSavingPin ? 'Menyimpan PIN...' : 'Simpan Security PIN' }}
        </button>
      </div>
    </form>

    <!-- Toast Notifikasi -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'

const profile = ref({
  nama: 'Rina Wulandari, S.Kom',
  jabatan: 'Operator Dapodik & Admin Sekolah / TU',
  nip: '199205142018012004',
  email: 'rina.wulandari@sman1nusantara.sch.id',
})

const pinForm = ref({
  currentPassword: '',
  newPin: '',
})

const pinError = ref('')
const isSavingPin = ref(false)

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const initials = computed(() => {
  const parts = profile.value.nama.trim().split(/\s+/)
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || 'RW'
})

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const saveProfile = () => {
  showToast('Profil operator berhasil diperbarui.')
}

const saveSecurityPin = () => {
  pinError.value = ''
  const pin = pinForm.value.newPin.trim()

  if (!pinForm.value.currentPassword) {
    pinError.value = 'Password saat ini wajib diisi.'
    return
  }
  if (pin.length < 4 || pin.length > 32) {
    pinError.value = 'Security PIN harus terdiri dari 4 hingga 32 karakter.'
    return
  }

  isSavingPin.value = true
  pinForm.value.currentPassword = ''
  pinForm.value.newPin = ''
  isSavingPin.value = false
  showToast('Security PIN berhasil diperbarui.')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>