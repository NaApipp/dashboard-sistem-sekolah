<template>
  <div class="max-w-4xl space-y-6">
    <!-- Profile Summary Card -->
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4">
      <span class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0">
        {{ authStore.displayInitials }}
      </span>
      <div class="min-w-0">
        <h1 class="font-headline text-headline-md text-text-primary truncate">{{ authStore.displayName }}</h1>
        <p class="font-body text-body-md text-text-secondary">
          Admin Sekolah / TU • {{ authStore.schoolName }}
        </p>
      </div>
    </div>

    <!-- Account Info (Read-only from /auth/me) -->
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm space-y-4">
      <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">Informasi Akun Operator</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-sm">
        <div>
          <span class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap</span>
          <p class="px-3 py-2 rounded-md bg-surface-subtle border border-border text-text-primary">{{ authStore.displayName }}</p>
        </div>
        <div>
          <span class="block font-label text-label-sm text-text-secondary mb-1">Email / Identifier</span>
          <p class="px-3 py-2 rounded-md bg-surface-subtle border border-border font-mono text-mono-sm text-text-primary">{{ userIdentifier }}</p>
        </div>
        <div>
          <span class="block font-label text-label-sm text-text-secondary mb-1">Peran Sistem</span>
          <p class="px-3 py-2 rounded-md bg-surface-subtle border border-border text-text-primary">{{ authStore.userRole || 'admin' }}</p>
        </div>
        <div>
          <span class="block font-label text-label-sm text-text-secondary mb-1">Status Security PIN</span>
          <p class="px-3 py-2 rounded-md bg-surface-subtle border border-border">
            <span
              class="px-2 py-0.5 rounded-full font-label text-label-sm"
              :class="authStore.hasSecurityPin ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
            >
              {{ authStore.hasSecurityPin ? 'Sudah Diatur' : 'Belum Diatur' }}
            </span>
          </p>
        </div>
      </div>
    </div>

    <!-- Security PIN Management (Live API /auth/security-pin) -->
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm">
      <SecurityPinForm />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import SecurityPinForm from '../../components/SecurityPinForm.vue'

const authStore = useAuthStore()

const userIdentifier = computed(() => {
  const u = authStore.user
  return u?.email || u?.identifier || u?.username || '-'
})
</script>
