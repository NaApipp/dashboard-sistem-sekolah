<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Monitoring Akun Sekolah &amp; Tenant</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Pantau status akun Admin TU, aktivitas login, kelengkapan kop surat, dan kuota tenant
        </p>
      </div>
      <div class="flex items-center gap-2.5 shrink-0">
        <button
          @click="refreshStatus"
          type="button"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-text-primary transition-colors cursor-pointer"
        >
          <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': refreshing }" />
          Segarkan Status
        </button>
        <router-link
          to="/super-service/buat-admin-kop"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors"
        >
          <UserPlus class="w-4 h-4" />
          Buat Akun Sekolah
        </router-link>
      </div>
    </div>

    <!-- 4 KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Total Tenant Sekolah</span>
          <div class="w-8 h-8 rounded-lg bg-primary-soft text-primary flex items-center justify-center">
            <Building2 class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">
            {{ servisStore.totalSchoolsCount }}
          </span>
          <span class="px-2 py-0.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm">
            +6 bulan ini
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">114 Aktif • 19 Trial • 9 Terkunci</p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Akun Admin TU Aktif</span>
          <div class="w-8 h-8 rounded-lg bg-success-soft text-success flex items-center justify-center">
            <ShieldCheck class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">138</span>
          <span class="px-2 py-0.5 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-sm">
            4 Pending
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">97,1% sudah aktifkan PIN 6 digit</p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Kelengkapan Kop &amp; Logo</span>
          <div class="w-8 h-8 rounded-lg bg-accent-soft text-on-accent-soft flex items-center justify-center">
            <FileBadge class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">129</span>
          <span class="font-mono text-body-sm text-text-secondary">/{{ servisStore.totalSchoolsCount }}</span>
          <span class="px-2 py-0.5 rounded-md bg-accent-soft text-on-accent-soft font-label text-label-sm">
            90,8%
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">13 sekolah belum unggah logo</p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Akun Terkunci &amp; Peringatan</span>
          <div class="w-8 h-8 rounded-lg bg-warning-soft text-warning flex items-center justify-center">
            <AlertTriangle class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">9</span>
          <span class="px-2 py-0.5 rounded-md bg-error/10 text-error font-label text-label-sm">
            3 Kuota Penuh
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">Perlu buka kunci atau tambah kuota</p>
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div class="md:col-span-5 relative">
          <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama sekolah, NPSN, atau email Admin TU..."
            class="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary/20"
          />
        </div>
        <div class="md:col-span-2">
          <select
            v-model="statusFilter"
            class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
          >
            <option value="">Semua Status Akun</option>
            <option value="Aktif">Aktif</option>
            <option value="Trial">Trial</option>
            <option value="Pending">Pending</option>
            <option value="Terkunci">Terkunci</option>
          </select>
        </div>
        <div class="md:col-span-3">
          <select
            v-model="kopFilter"
            class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
          >
            <option value="">Semua Status Kop</option>
            <option value="Kop Lengkap">Kop Lengkap</option>
            <option value="Belum Upload Kop">Belum Upload Kop</option>
          </select>
        </div>
        <div class="md:col-span-2">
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

    <!-- Monitoring Table -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="font-display text-title-md text-text-primary">Daftar Monitoring Akun Sekolah &amp; Tenant</h2>
          <p class="font-body text-body-sm text-text-secondary">
            Klik Detail untuk melihat informasi akun Admin TU, pemakaian storage, dan status kop surat.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface-subtle text-text-secondary font-body text-body-sm shrink-0">
          Menampilkan {{ filteredList.length }} dari {{ servisStore.totalSchoolsCount }}
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/50 text-text-secondary font-label text-label-sm">
              <th class="py-3 px-5 font-medium">Sekolah &amp; Domain</th>
              <th class="py-3 px-4 font-medium">Akun Admin TU</th>
              <th class="py-3 px-4 font-medium">Status &amp; Kop</th>
              <th class="py-3 px-4 font-medium">Pengguna &amp; Storage</th>
              <th class="py-3 px-4 font-medium">Aktivitas</th>
              <th class="py-3 px-5 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-for="item in filteredList" :key="item.id" class="hover:bg-surface-subtle/40 transition-colors">
              <td class="py-3.5 px-5">
                <div class="font-label text-label-md text-text-primary">{{ item.name }}</div>
                <div class="font-mono text-mono-sm text-text-secondary mt-0.5">
                  {{ item.npsn }} • {{ item.domain }}
                </div>
              </td>
              <td class="py-3.5 px-4">
                <div class="font-label text-label-md text-text-primary">{{ item.adminName }}</div>
                <div class="font-mono text-mono-sm text-text-secondary mt-0.5">{{ item.adminEmail }}</div>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded-full font-label text-[11px]"
                  :class="statusBadgeClass(item.status)"
                >
                  {{ item.status === 'Trial' ? 'Trial (12 hr)' : item.status }}
                </span>
                <div
                  class="font-body text-body-sm mt-1"
                  :class="item.kopStatus === 'Kop Lengkap' ? 'text-success font-medium' : 'text-error font-medium'"
                >
                  {{ item.kopStatus }}
                </div>
              </td>
              <td class="py-3.5 px-4 whitespace-nowrap">
                <div class="font-label text-label-md text-text-primary tabular-nums">{{ formatNumber(item.users) }} user</div>
                <div
                  class="font-mono text-mono-sm mt-0.5 tabular-nums"
                  :class="item.storageUsedGb / item.storageQuotaGb >= 0.9 ? 'text-error font-semibold' : 'text-text-secondary'"
                >
                  {{ item.storageUsedGb }} / {{ item.storageQuotaGb }} GB
                </div>
              </td>
              <td class="py-3.5 px-4 whitespace-nowrap">
                <div class="font-body text-body-sm text-text-primary">{{ item.lastActivity }}</div>
                <div
                  class="font-mono text-mono-sm mt-0.5"
                  :class="
                    item.activityMetaType === 'success'
                      ? 'text-success'
                      : item.activityMetaType === 'error'
                        ? 'text-error'
                        : 'text-text-secondary'
                  "
                >
                  {{ item.activityMeta }}
                </div>
              </td>
              <td class="py-3.5 px-5 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-2">
                  <button
                    @click="selectedSchool = item"
                    type="button"
                    class="px-2.5 py-1 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"
                  >
                    Detail
                  </button>
                  <button
                    v-if="item.status === 'Terkunci'"
                    @click="handleUnlock(item)"
                    type="button"
                    class="px-2.5 py-1 rounded-md bg-primary text-on-primary hover:bg-primary/90 font-label text-label-sm cursor-pointer"
                  >
                    Buka
                  </button>
                  <button
                    v-else-if="item.status === 'Pending'"
                    @click="handleResendInvite(item)"
                    type="button"
                    class="px-2.5 py-1 rounded-md border border-primary/30 text-primary bg-primary-soft hover:bg-primary/10 font-label text-label-sm cursor-pointer"
                  >
                    Kirim
                  </button>
                  <button
                    v-else
                    @click="handleResetPassword(item)"
                    type="button"
                    class="px-2.5 py-1 rounded-md border border-primary/30 text-primary hover:bg-primary-soft font-label text-label-sm cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Security & Activity Log -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="px-5 py-4 border-b border-border flex items-center gap-2">
        <ShieldAlert class="w-4 h-4 text-primary" />
        <h2 class="font-display text-title-md text-text-primary">Log Aktivitas &amp; Keamanan Akun Sekolah</h2>
      </div>
      <div class="divide-y divide-border/70">
        <div
          v-for="log in servisStore.securityLogs"
          :key="log.id"
          class="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div>
            <div
              class="font-label text-label-md"
              :class="log.severity === 'danger' ? 'text-error' : 'text-text-primary'"
            >
              {{ log.title }}
            </div>
            <div class="font-body text-body-sm text-text-secondary mt-0.5">{{ log.detail }}</div>
          </div>
          <span class="font-mono text-mono-sm text-text-secondary shrink-0">{{ log.time }}</span>
        </div>
      </div>
    </div>

    <!-- Detail Modal -->
    <div
      v-if="selectedSchool"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="selectedSchool = null"
    >
      <div class="bg-surface rounded-2xl border border-border shadow-xl max-w-lg w-full p-6 space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-display text-title-lg text-text-primary">{{ selectedSchool.name }}</h3>
            <p class="font-mono text-mono-sm text-text-secondary mt-0.5">{{ selectedSchool.domain }}</p>
          </div>
          <button @click="selectedSchool = null" type="button" class="p-1.5 rounded-lg hover:bg-surface-subtle">
            <X class="w-4 h-4 text-text-secondary" />
          </button>
        </div>

        <div class="grid grid-cols-2 gap-3 text-body-sm bg-surface-subtle/60 p-4 rounded-xl border border-border">
          <div>
            <span class="text-text-secondary block">NPSN</span>
            <span class="font-mono font-medium text-text-primary">{{ selectedSchool.npsn }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Paket Layanan</span>
            <span class="font-label text-text-primary">{{ selectedSchool.paket }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Admin TU</span>
            <span class="font-label text-text-primary">{{ selectedSchool.adminName }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Email Login</span>
            <span class="font-mono text-text-primary break-all">{{ selectedSchool.adminEmail }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Status Kop Surat</span>
            <span class="font-label text-text-primary">{{ selectedSchool.kopStatus }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Pemakaian Storage</span>
            <span class="font-mono text-text-primary">{{ selectedSchool.storageUsedGb }} / {{ selectedSchool.storageQuotaGb }} GB</span>
          </div>
        </div>

        <div class="flex justify-end gap-2">
          <button
            @click="selectedSchool = null"
            type="button"
            class="px-4 py-2 rounded-lg border border-border hover:bg-surface-subtle font-label text-label-md text-text-primary cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useServisStore } from '../../stores/servis'
import {
  RefreshCw,
  UserPlus,
  Building2,
  ShieldCheck,
  FileBadge,
  AlertTriangle,
  Search,
  ShieldAlert,
  X,
} from 'lucide-vue-next'

const servisStore = useServisStore()

const searchQuery = ref('')
const statusFilter = ref('')
const kopFilter = ref('')
const paketFilter = ref('')
const refreshing = ref(false)
const feedbackMessage = ref('')
const selectedSchool = ref(null)

const filteredList = computed(() => {
  return servisStore.schools.filter((item) => {
    const q = searchQuery.value.trim().toLowerCase()
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.npsn.includes(q) ||
      item.adminEmail.toLowerCase().includes(q) ||
      item.adminName.toLowerCase().includes(q)
    const matchStatus = !statusFilter.value || item.status === statusFilter.value
    const matchKop = !kopFilter.value || item.kopStatus === kopFilter.value
    const matchPaket = !paketFilter.value || item.paket === paketFilter.value
    return matchQ && matchStatus && matchKop && matchPaket
  })
})

function statusBadgeClass(status) {
  if (status === 'Aktif') return 'bg-success-soft text-on-success-soft'
  if (status === 'Trial') return 'bg-warning-soft text-on-warning-soft'
  if (status === 'Terkunci') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

function formatNumber(n) {
  return new Intl.NumberFormat('id-ID').format(n)
}

function refreshStatus() {
  refreshing.value = true
  setTimeout(() => {
    refreshing.value = false
    feedbackMessage.value = 'Status seluruh tenant dan akun Admin TU telah disegarkan.'
  }, 450)
}

function handleUnlock(item) {
  servisStore.unlockSchool(item.id)
  feedbackMessage.value = `Kunci akun ${item.name} berhasil dibuka.`
}

function handleResendInvite(item) {
  feedbackMessage.value = `Undangan aktivasi dikirim ulang ke ${item.adminEmail}.`
}

function handleResetPassword(item) {
  feedbackMessage.value = `Tautan reset password sementara dikirim ke ${item.adminEmail}.`
}
</script>
