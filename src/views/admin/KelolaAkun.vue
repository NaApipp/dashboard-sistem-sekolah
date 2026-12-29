<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Matriks Peran &amp; Hak Akses
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Atur izin akses modul untuk Kepala Sekolah, Admin TU, Wali Kelas, Guru Mapel, dan Siswa.
        </p>
      </div>
      <router-link
        :to="tenantPath('/sekolah/akun')"
        class="inline-flex items-center justify-center px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm shrink-0 transition-colors"
      >
        Buka Kelola Akun Massal
      </router-link>
    </div>

    <!-- Tabel Matriks Peran -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Peran Sistem</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Jumlah Akun</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Cakupan Akses Utama</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="role in roles"
              :key="role.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ role.name }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ role.count }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ role.scope }}</td>
              <td class="px-4 py-3">
                <button
                  type="button"
                  @click="toggleStatus(role)"
                  :class="role.active ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-text-secondary'"
                  class="px-2.5 py-0.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
                >
                  {{ role.active ? 'Aktif' : 'Nonaktif' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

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
import { ref, onBeforeUnmount } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'

const roles = ref([
  {
    id: 'admin-tu',
    name: 'Admin Sekolah / TU',
    count: '4',
    scope: 'Data Induk, Impor Excel, Akun Massal, Jadwal, Pengaturan',
    active: true,
  },
  {
    id: 'kepsek',
    name: 'Kepala Sekolah',
    count: '1',
    scope: 'Monitoring Eksekutif, Rapor, Laporan & Pengumuman',
    active: true,
  },
  {
    id: 'guru',
    name: 'Guru & Wali Kelas',
    count: '78',
    scope: 'Absensi Kelas, Input Nilai, Rapor & Jadwal Mengajar',
    active: true,
  },
  {
    id: 'siswa',
    name: 'Siswa',
    count: '1.428',
    scope: 'Jadwal Pribadi, Kehadiran, Nilai & Rapor Digital',
    active: true,
  },
])

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const toggleStatus = (role) => {
  role.active = !role.active
  showToast(`Status peran ${role.name} diubah menjadi ${role.active ? 'Aktif' : 'Nonaktif'}.`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>