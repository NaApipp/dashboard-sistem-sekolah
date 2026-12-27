<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h3 class="text-headline-md font-display">Kelola Akun Pengguna</h3>
      <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">Endpoint: /accounts</span>
    </div>

    <div class="bg-surface p-6 rounded-xl border border-border space-y-6">
      <SecurityPinForm />

      <hr class="border-border">

      <div class="space-y-4">
        <p class="text-body-md text-text-secondary">Manajemen akun dan status akses pengguna di lingkungan sekolah.</p>

        <div v-if="loading" class="text-text-secondary">Memuat data akun...</div>
        <div v-else-if="error" class="text-error">{{ error }}</div>
        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border text-label-sm text-text-secondary uppercase">
                <th class="p-3">Nama</th>
                <th class="p-3">Email</th>
                <th class="p-3">Role</th>
                <th class="p-3">Status</th>
                <th class="p-3 text-right">Aksi (PATCH)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-body-md">
              <tr v-for="(item, idx) in accounts" :key="idx" class="hover:bg-surface-subtle/50">
                <td class="p-3 font-medium text-text-primary">{{ item.name || '-' }}</td>
                <td class="p-3 text-text-secondary">{{ item.email || '-' }}</td>
                <td class="p-3"><span class="px-2 py-0.5 rounded bg-surface-subtle text-xs font-semibold">{{ item.role || '-' }}</span></td>
                <td class="p-3"><span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-success-soft text-on-success-soft">{{ item.status || 'Aktif' }}</span></td>
                <td class="p-3 text-right">
                  <button @click="toggleStatus(item)" class="text-primary hover:underline text-sm font-medium">Ubah Status</button>
                </td>
              </tr>
              <tr v-if="accounts.length === 0">
                <td colspan="5" class="p-6 text-center text-text-secondary">Belum ada akun terdaftar.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAccounts, updateAccount } from '../../services/api/account'
import SecurityPinForm from '../../components/SecurityPinForm.vue'

const accounts = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await getAccounts()
    accounts.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat akun.'
  } finally {
    loading.value = false
  }
})

async function toggleStatus(item) {
  const newStatus = prompt(`Ubah status untuk ${item.name} (Aktif / Nonaktif):`, 'Aktif')
  if (!newStatus) return
  try {
    await updateAccount(item.id, { status: newStatus })
    alert('Status akun berhasil diperbarui.')
    const res = await getAccounts()
    accounts.value = res.data || res.items || res || []
  } catch (err) {
    alert('Gagal update akun: ' + err.message)
  }
}
</script>
