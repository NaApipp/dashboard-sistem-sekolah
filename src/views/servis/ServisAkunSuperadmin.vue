<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="font-display text-headline-md text-text-primary">Akun Superadmin Sekolah</h1>
      <p class="font-body text-body-md text-text-secondary mt-1">
        Kelola akun administrator utama setiap sekolah, reset password satu kali, dan buka kunci akun.
      </p>
    </div>

    <!-- Feedback -->
    <div
      v-if="feedbackMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-success-soft text-on-success-soft border border-success/20 text-body-sm font-medium"
    >
      <span>{{ feedbackMessage }}</span>
      <button @click="feedbackMessage = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- Table Card -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/50 text-text-secondary font-label text-label-sm">
              <th class="py-3.5 px-5 font-medium">Nama</th>
              <th class="py-3.5 px-4 font-medium">Email</th>
              <th class="py-3.5 px-4 font-medium">Sekolah</th>
              <th class="py-3.5 px-4 font-medium">Status</th>
              <th class="py-3.5 px-4 font-medium">Login Terakhir</th>
              <th class="py-3.5 px-5 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-for="admin in servisStore.superadmins" :key="admin.id" class="hover:bg-surface-subtle/40 transition-colors">
              <td class="py-4 px-5 font-label text-label-md text-text-primary">
                {{ admin.name }}
              </td>
              <td class="py-4 px-4 font-mono text-mono-sm text-text-secondary">
                {{ admin.email }}
              </td>
              <td class="py-4 px-4 font-body text-body-sm text-text-primary">
                {{ admin.school }}
              </td>
              <td class="py-4 px-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm"
                  :class="admin.status === 'Aktif' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                >
                  {{ admin.status }}
                </span>
              </td>
              <td class="py-4 px-4 font-body text-body-sm text-text-secondary whitespace-nowrap">
                {{ admin.lastLogin }}
              </td>
              <td class="py-4 px-5 text-right whitespace-nowrap">
                <div class="inline-flex flex-col items-end gap-1">
                  <button
                    v-if="admin.status === 'Terkunci'"
                    @click="handleToggleLock(admin)"
                    type="button"
                    class="font-label text-label-sm text-success hover:underline cursor-pointer"
                  >
                    Buka Kunci
                  </button>
                  <button
                    @click="handleResetPassword(admin)"
                    type="button"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Reset Password
                  </button>
                  <button
                    v-if="admin.status === 'Aktif'"
                    @click="handleToggleLock(admin)"
                    type="button"
                    class="font-label text-label-sm text-error hover:underline cursor-pointer"
                  >
                    Nonaktifkan
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useServisStore } from '../../stores/servis'
import { X } from 'lucide-vue-next'

const servisStore = useServisStore()
const feedbackMessage = ref('')

function handleResetPassword(admin) {
  servisStore.resetSuperadminPassword(admin.id)
  feedbackMessage.value = `Password satu kali untuk ${admin.name} (${admin.email}) telah dikirim.`
}

function handleToggleLock(admin) {
  servisStore.toggleSuperadminLock(admin.id)
  feedbackMessage.value =
    admin.status === 'Aktif'
      ? `Akun ${admin.name} berhasil dibuka kuncinya.`
      : `Akun ${admin.name} telah dinonaktifkan sementara.`
}
</script>
