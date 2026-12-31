<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="font-display text-headline-md text-text-primary">Manajemen Sekolah Tenant</h1>
      <p class="font-body text-body-md text-text-secondary mt-1">
        Kelola status langganan, masa trial, paket fitur, dan data sekolah terdaftar ({{ servisStore.totalSchoolsCount }} Institusi).
      </p>
    </div>

    <!-- Filter Toolbar -->
    <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="relative">
          <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama sekolah atau NPSN..."
            class="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary/20"
          />
        </div>

        <select
          v-model="statusFilter"
          class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
        >
          <option value="">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Trial">Trial</option>
          <option value="Nonaktif">Nonaktif</option>
          <option value="Terkunci">Terkunci</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          v-model="jenjangFilter"
          class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
        >
          <option value="">Semua Jenjang</option>
          <option value="SD">SD</option>
          <option value="SMP">SMP</option>
          <option value="SMA">SMA</option>
          <option value="SMK">SMK</option>
          <option value="MA">MA</option>
        </select>

        <select
          v-model="paketFilter"
          class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
        >
          <option value="">Semua Paket</option>
          <option value="Dasar">Dasar</option>
          <option value="Standar">Standar</option>
          <option value="Lengkap">Lengkap</option>
        </select>
      </div>
    </div>

    <!-- Feedback Banner -->
    <div
      v-if="feedbackMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-success-soft text-on-success-soft border border-success/20 text-body-sm font-medium"
    >
      <span>{{ feedbackMessage }}</span>
      <button @click="feedbackMessage = ''" type="button" class="text-on-success-soft/80 hover:text-on-success-soft">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- Table Card -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/50 text-text-secondary font-label text-label-sm">
              <th class="py-3.5 px-5 font-medium">Nama Sekolah</th>
              <th class="py-3.5 px-4 font-medium">NPSN</th>
              <th class="py-3.5 px-4 font-medium">Jenjang</th>
              <th class="py-3.5 px-4 font-medium">Status</th>
              <th class="py-3.5 px-4 font-medium">Paket</th>
              <th class="py-3.5 px-4 font-medium">Pengguna</th>
              <th class="py-3.5 px-4 font-medium">Masa Aktif / Trial</th>
              <th class="py-3.5 px-5 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-for="school in filteredSchools" :key="school.id" class="hover:bg-surface-subtle/40 transition-colors">
              <td class="py-4 px-5 font-label text-label-md text-text-primary whitespace-nowrap">
                {{ school.name }}
              </td>
              <td class="py-4 px-4 font-mono text-mono-sm text-text-secondary tabular-nums whitespace-nowrap">
                {{ school.npsn }}
              </td>
              <td class="py-4 px-4 font-body text-body-sm text-text-primary whitespace-nowrap">
                {{ school.jenjang }}
              </td>
              <td class="py-4 px-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm"
                  :class="statusBadgeClass(school.status)"
                >
                  {{ school.status }}
                </span>
              </td>
              <td class="py-4 px-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-md font-label text-label-sm border"
                  :class="paketBadgeClass(school.paket)"
                >
                  {{ school.paket }}
                </span>
              </td>
              <td class="py-4 px-4 font-mono text-mono-sm text-text-primary tabular-nums whitespace-nowrap">
                {{ formatNumber(school.users) }}
              </td>
              <td
                class="py-4 px-4 font-body text-body-sm whitespace-nowrap"
                :class="school.expiryHighlight ? 'text-warning font-medium' : 'text-text-secondary'"
              >
                {{ school.expiryLabel }}
              </td>
              <td class="py-4 px-5 text-right whitespace-nowrap">
                <router-link
                  v-if="school.status === 'Aktif'"
                  :to="{ path: '/super-service/paket', query: { schoolId: school.id } }"
                  class="font-label text-label-md text-primary hover:underline"
                >
                  Kelola Fitur
                </router-link>
                <button
                  v-else
                  @click="handleAction(school)"
                  type="button"
                  class="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  {{ school.status === 'Trial' ? 'Perpanjang / Aktivasi' : 'Aktifkan' }}
                </button>
              </td>
            </tr>
            <tr v-if="filteredSchools.length === 0">
              <td colspan="8" class="py-10 text-center text-body-sm text-text-secondary">
                Tidak ada sekolah yang sesuai dengan filter pencarian.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useServisStore } from '../../stores/servis'
import { Search, X } from 'lucide-vue-next'

const servisStore = useServisStore()

const searchQuery = ref('')
const statusFilter = ref('')
const jenjangFilter = ref('')
const paketFilter = ref('')
const feedbackMessage = ref('')

const filteredSchools = computed(() => {
  return servisStore.schools.filter((s) => {
    const q = searchQuery.value.trim().toLowerCase()
    const matchQ = !q || s.name.toLowerCase().includes(q) || s.npsn.includes(q)
    const matchStatus = !statusFilter.value || s.status === statusFilter.value
    const matchJenjang = !jenjangFilter.value || s.jenjang === jenjangFilter.value
    const matchPaket = !paketFilter.value || s.paket === paketFilter.value
    return matchQ && matchStatus && matchJenjang && matchPaket
  })
})

function statusBadgeClass(status) {
  if (status === 'Aktif') return 'bg-success-soft text-on-success-soft'
  if (status === 'Trial') return 'bg-warning-soft text-on-warning-soft'
  if (status === 'Terkunci') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

function paketBadgeClass(paket) {
  if (paket === 'Lengkap') return 'bg-primary-soft text-primary border-primary/25'
  if (paket === 'Standar') return 'bg-surface text-text-primary border-border-strong'
  return 'bg-surface-subtle text-text-secondary border-border'
}

function formatNumber(n) {
  return new Intl.NumberFormat('id-ID').format(n)
}

function handleAction(school) {
  servisStore.activateOrExtendSchool(school.id)
  feedbackMessage.value = `Layanan untuk ${school.name} berhasil diaktifkan hingga 30 Des 2027.`
}
</script>
