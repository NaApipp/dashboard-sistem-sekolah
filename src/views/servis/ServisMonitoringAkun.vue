<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Monitoring Akun Sekolah &amp; Tenant</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Pantau status tenant sekolah, kelengkapan kop surat &amp; logo dari API, serta buat akun Admin TU.
        </p>
      </div>
      <div class="flex items-center gap-2.5 shrink-0">
        <button
          @click="loadMonitoringData"
          :disabled="loading"
          type="button"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-text-primary transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': loading }" />
          Segarkan Status
        </button>
        <router-link
          to="/super-service/buat-admin-kop"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors"
        >
          <UserPlus class="w-4 h-4" />
          Buat Admin &amp; Kop
        </router-link>
      </div>
    </div>

    <!-- 4 KPI Cards (from API) -->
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
            {{ totalCount }}
          </span>
          <span class="px-2 py-0.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm">
            Live DB
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">
          {{ paidCount }} Paid • {{ trialCount }} Trial • {{ inactiveCount }} Lainnya
        </p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Tenant Aktif (Paid)</span>
          <div class="w-8 h-8 rounded-lg bg-success-soft text-success flex items-center justify-center">
            <ShieldCheck class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">
            {{ paidCount }}
          </span>
          <span class="px-2 py-0.5 rounded-md bg-success-soft text-on-success-soft font-label text-label-sm tabular-nums">
            {{ paidPercent }}%
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">Siap diakses via :schoolSlug</p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Kelengkapan Kop &amp; Logo</span>
          <div class="w-8 h-8 rounded-lg bg-accent-soft text-on-accent-soft flex items-center justify-center">
            <FileBadge class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">
            {{ kopCompleteCount }}
          </span>
          <span class="font-mono text-body-sm text-text-secondary">/{{ rows.length }}</span>
          <span class="px-2 py-0.5 rounded-md bg-accent-soft text-on-accent-soft font-label text-label-sm tabular-nums">
            {{ kopPercent }}%
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">
          {{ kopIncompleteCount }} sekolah belum lengkap kop/logo
        </p>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <span class="font-body text-body-sm text-text-secondary font-medium">Belum Upload Logo / Kop</span>
          <div class="w-8 h-8 rounded-lg bg-warning-soft text-warning flex items-center justify-center">
            <AlertTriangle class="w-4 h-4" />
          </div>
        </div>
        <div class="flex items-baseline gap-2.5">
          <span class="font-display text-[32px] leading-none font-bold text-text-primary tabular-nums">
            {{ kopIncompleteCount }}
          </span>
          <span v-if="trialCount > 0" class="px-2 py-0.5 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-sm">
            {{ trialCount }} Trial
          </span>
        </div>
        <p class="font-body text-body-sm text-text-secondary">Perlu lengkapi profil &amp; kop surat</p>
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div class="md:col-span-6 relative">
          <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama sekolah, schoolSlug, NPSN, atau database..."
            class="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary/20"
          />
        </div>
        <div class="md:col-span-3">
          <select
            v-model="statusFilter"
            class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
          >
            <option value="">Semua Status Tenant</option>
            <option value="paid">Paid (Aktif)</option>
            <option value="trial">Trial</option>
            <option value="unpaid">Unpaid</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div class="md:col-span-3">
          <select
            v-model="kopFilter"
            class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
          >
            <option value="">Semua Status Kop</option>
            <option value="complete">Kop &amp; Logo Lengkap</option>
            <option value="incomplete">Belum Lengkap</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Feedback / Error Banners -->
    <div
      v-if="feedbackMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-success-soft text-on-success-soft border border-success/20 text-body-sm font-medium"
    >
      <span>{{ feedbackMessage }}</span>
      <button @click="feedbackMessage = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <div
      v-if="errorMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-error/10 text-error border border-error/20 text-body-sm font-medium"
    >
      <span>{{ errorMessage }}</span>
      <button @click="errorMessage = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- Monitoring Table -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 class="font-display text-title-md text-text-primary">Daftar Monitoring Tenant &amp; Profil Sekolah</h2>
          <p class="font-body text-body-sm text-text-secondary">
            Data digabungkan dari <span class="font-mono">GET /super-service/schools</span> dan <span class="font-mono">GET /:schoolSlug/school-profile</span>.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface-subtle text-text-secondary font-body text-body-sm shrink-0">
          Menampilkan {{ filteredList.length }} dari {{ totalCount }}
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-border bg-surface-subtle/50 text-text-secondary font-label text-label-sm">
              <th class="py-3 px-5 font-medium">Sekolah &amp; Slug</th>
              <th class="py-3 px-4 font-medium">Database &amp; NPSN</th>
              <th class="py-3 px-4 font-medium">Status &amp; Kop</th>
              <th class="py-3 px-4 font-medium">Kelengkapan Media</th>
              <th class="py-3 px-4 font-medium">Pembaruan Profil</th>
              <th class="py-3 px-5 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-if="loading && rows.length === 0">
              <td colspan="6" class="py-10 text-center text-body-sm text-text-secondary">
                Memuat data monitoring tenant dan profil sekolah dari API...
              </td>
            </tr>
            <tr v-for="item in filteredList" :key="item.id" class="hover:bg-surface-subtle/40 transition-colors">
              <td class="py-3.5 px-5">
                <div class="font-label text-label-md text-text-primary">{{ item.name }}</div>
                <div class="font-mono text-mono-sm text-primary mt-0.5">{{ item.schoolSlug }}</div>
              </td>
              <td class="py-3.5 px-4">
                <div class="font-mono text-mono-sm text-text-primary">{{ item.dbName || '-' }}</div>
                <div class="font-mono text-[11px] text-text-secondary mt-0.5">
                  NPSN: {{ item.profile?.npsn || '-' }}
                </div>
              </td>
              <td class="py-3.5 px-4">
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded-full font-label text-[11px] capitalize"
                  :class="statusBadgeClass(item.status)"
                >
                  {{ item.status }}
                </span>
                <div
                  class="font-body text-body-sm mt-1"
                  :class="item.isKopComplete ? 'text-success font-medium' : 'text-warning font-medium'"
                >
                  {{ item.profileError ? 'Profil belum siap' : item.isKopComplete ? 'Kop Lengkap' : 'Belum Lengkap' }}
                </div>
              </td>
              <td class="py-3.5 px-4 whitespace-nowrap">
                <div class="flex items-center gap-1.5 text-[11px] font-label">
                  <span
                    class="px-2 py-0.5 rounded-md border"
                    :class="item.profile?.logo_sekolah ? 'bg-success-soft text-on-success-soft border-success/20' : 'bg-surface-subtle text-text-secondary border-border'"
                  >
                    Logo Sekolah
                  </span>
                  <span
                    class="px-2 py-0.5 rounded-md border"
                    :class="item.profile?.logoPemda ? 'bg-success-soft text-on-success-soft border-success/20' : 'bg-surface-subtle text-text-secondary border-border'"
                  >
                    Logo Pemda
                  </span>
                </div>
              </td>
              <td class="py-3.5 px-4 whitespace-nowrap font-mono text-mono-sm text-text-secondary">
                {{ formatDate(item.profile?.updatedAt) }}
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
                    @click="openCreateAdminModal(item)"
                    type="button"
                    class="px-2.5 py-1 rounded-md border border-primary/30 text-primary bg-primary-soft hover:bg-primary/15 font-label text-label-sm cursor-pointer"
                  >
                    + Admin TU
                  </button>
                  <router-link
                    :to="{ path: '/super-service/buat-admin-kop', query: { schoolSlug: item.schoolSlug } }"
                    class="px-2.5 py-1 rounded-md bg-primary text-on-primary hover:bg-primary/90 font-label text-label-sm"
                  >
                    Kelola Kop
                  </router-link>
                </div>
              </td>
            </tr>
            <tr v-if="!loading && filteredList.length === 0">
              <td colspan="6" class="py-10 text-center text-body-sm text-text-secondary">
                Tidak ada tenant sekolah yang sesuai dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail Modal -->
    <div
      v-if="selectedSchool"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="selectedSchool = null"
    >
      <div class="bg-surface rounded-2xl border border-border shadow-xl max-w-xl w-full p-6 space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-display text-title-lg text-text-primary">{{ selectedSchool.name }}</h3>
            <p class="font-mono text-mono-sm text-primary mt-0.5">{{ selectedSchool.schoolSlug }}</p>
          </div>
          <button @click="selectedSchool = null" type="button" class="p-1.5 rounded-lg hover:bg-surface-subtle cursor-pointer">
            <X class="w-4 h-4 text-text-secondary" />
          </button>
        </div>

        <div class="grid grid-cols-2 gap-3 text-body-sm bg-surface-subtle/60 p-4 rounded-xl border border-border">
          <div>
            <span class="text-text-secondary block">NPSN</span>
            <span class="font-mono font-medium text-text-primary">{{ selectedSchool.profile?.npsn || '-' }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Status Tenant</span>
            <span class="font-label text-text-primary capitalize">{{ selectedSchool.status }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Database Tenant</span>
            <span class="font-mono text-text-primary break-all">{{ selectedSchool.dbName || '-' }}</span>
          </div>
          <div>
            <span class="text-text-secondary block">Pembaruan Profil</span>
            <span class="font-mono text-text-primary">{{ formatDate(selectedSchool.profile?.updatedAt) }}</span>
          </div>
          <div class="col-span-2">
            <span class="text-text-secondary block">Kop Surat</span>
            <span class="font-label text-text-primary">
              {{ selectedSchool.profile?.kopBaris1 || '-' }} • {{ selectedSchool.profile?.kopBaris2 || '-' }}
            </span>
          </div>
          <div class="col-span-2">
            <span class="text-text-secondary block">Alamat &amp; Kontak Kop</span>
            <span class="text-text-primary">
              {{ selectedSchool.profile?.alamatLengkap || '-' }}
              <template v-if="selectedSchool.profile?.teleponEmailKop">
                ({{ selectedSchool.profile.teleponEmailKop }})
              </template>
            </span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2">
            <div class="w-12 h-12 rounded-lg border border-border bg-surface flex items-center justify-center overflow-hidden">
              <img v-if="selectedSchool.profile?.logoPemda" :src="selectedSchool.profile.logoPemda" alt="Logo Pemda" class="w-full h-full object-contain p-1" />
              <span v-else class="text-[10px] text-text-muted">No Pemda</span>
            </div>
            <div class="w-12 h-12 rounded-lg border border-border bg-surface flex items-center justify-center overflow-hidden">
              <img v-if="selectedSchool.profile?.logo_sekolah" :src="selectedSchool.profile.logo_sekolah" alt="Logo Sekolah" class="w-full h-full object-contain p-1" />
              <span v-else class="text-[10px] text-text-muted">No Logo</span>
            </div>
          </div>
          <div class="ml-auto flex gap-2">
            <router-link
              :to="{ path: '/super-service/buat-admin-kop', query: { schoolSlug: selectedSchool.schoolSlug } }"
              class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-md"
            >
              Edit di Buat Admin &amp; Kop
            </router-link>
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

    <!-- Modal Buat Admin TU (POST /api/v1/:schoolSlug/accounts/admin) -->
    <div
      v-if="adminTargetSchool"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="adminTargetSchool = null"
    >
      <form
        @submit.prevent="submitCreateAdmin"
        class="bg-surface rounded-2xl border border-border shadow-xl max-w-md w-full p-6 space-y-4"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <h3 class="font-display text-title-lg text-text-primary">Buat Akun Admin TU</h3>
            <p class="font-body text-body-sm text-text-secondary mt-0.5">
              {{ adminTargetSchool.name }} (<span class="font-mono">{{ adminTargetSchool.schoolSlug }}</span>)
            </p>
          </div>
          <button @click="adminTargetSchool = null" type="button" class="p-1.5 rounded-lg hover:bg-surface-subtle cursor-pointer">
            <X class="w-4 h-4 text-text-secondary" />
          </button>
        </div>

        <div v-if="adminError" class="px-3 py-2 rounded-lg bg-error/10 text-error text-body-sm">
          {{ adminError }}
        </div>

        <div class="space-y-3">
          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1">Identifier / Username *</label>
            <input
              v-model="adminForm.identifier"
              type="text"
              required
              minlength="3"
              placeholder="tu_sekolah"
              class="w-full px-3 py-2 rounded-lg border border-border bg-surface font-mono text-body-sm"
            />
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1">Nama Admin *</label>
            <input
              v-model="adminForm.name"
              type="text"
              required
              placeholder="Admin TU Sekolah"
              class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm"
            />
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1">Email (Opsional)</label>
            <input
              v-model="adminForm.email"
              type="email"
              placeholder="tu@sekolah.sch.id"
              class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm"
            />
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1">Password Awal (6 digit ddmmyy) *</label>
            <input
              v-model="adminForm.password"
              type="text"
              required
              pattern="\d{6}"
              maxlength="6"
              placeholder="150590"
              class="w-full px-3 py-2 rounded-lg border border-border bg-surface font-mono text-body-sm"
            />
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button
            @click="adminTargetSchool = null"
            type="button"
            class="px-4 py-2 rounded-lg border border-border hover:bg-surface-subtle font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="adminSaving"
            class="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md cursor-pointer disabled:opacity-60"
          >
            {{ adminSaving ? 'Menyimpan...' : 'Buat Akun Admin' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
  getSuperServiceSchoolsPaged,
  getSchoolProfile,
  createSchoolAdminAccount,
} from '../../services/api/superService'
import {
  RefreshCw,
  UserPlus,
  Building2,
  ShieldCheck,
  FileBadge,
  AlertTriangle,
  Search,
  X,
} from 'lucide-vue-next'

const rows = ref([])
const totalCount = ref(0)
const loading = ref(false)
const errorMessage = ref('')
const feedbackMessage = ref('')

const searchQuery = ref('')
const statusFilter = ref('')
const kopFilter = ref('')

const selectedSchool = ref(null)

const adminTargetSchool = ref(null)
const adminSaving = ref(false)
const adminError = ref('')
const adminForm = ref({
  identifier: '',
  name: '',
  email: '',
  password: '150590',
})

const paidCount = computed(
  () => rows.value.filter((r) => ['paid', 'active', 'aktif'].includes((r.status || '').toLowerCase())).length
)
const trialCount = computed(
  () => rows.value.filter((r) => (r.status || '').toLowerCase() === 'trial').length
)
const inactiveCount = computed(
  () => Math.max(0, rows.value.length - paidCount.value - trialCount.value)
)
const kopCompleteCount = computed(() => rows.value.filter((r) => r.isKopComplete).length)
const kopIncompleteCount = computed(() => Math.max(0, rows.value.length - kopCompleteCount.value))

function calcPercent(part, total) {
  if (!total) return '0,0'
  return ((part / total) * 100).toFixed(1).replace('.', ',')
}

const paidPercent = computed(() => calcPercent(paidCount.value, rows.value.length))
const kopPercent = computed(() => calcPercent(kopCompleteCount.value, rows.value.length))

const filteredList = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return rows.value.filter((item) => {
    const matchQ =
      !q ||
      (item.name || '').toLowerCase().includes(q) ||
      (item.schoolSlug || '').toLowerCase().includes(q) ||
      (item.dbName || '').toLowerCase().includes(q) ||
      (item.profile?.npsn || '').includes(q)
    const matchStatus = !statusFilter.value || (item.status || '').toLowerCase() === statusFilter.value
    const matchKop =
      !kopFilter.value ||
      (kopFilter.value === 'complete' && item.isKopComplete) ||
      (kopFilter.value === 'incomplete' && !item.isKopComplete)
    return matchQ && matchStatus && matchKop
  })
})

function statusBadgeClass(status) {
  const s = (status || '').toLowerCase()
  if (s === 'paid' || s === 'aktif' || s === 'active') return 'bg-success-soft text-on-success-soft'
  if (s === 'trial') return 'bg-warning-soft text-on-warning-soft'
  if (s === 'unpaid' || s === 'locked') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

async function loadMonitoringData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getSuperServiceSchoolsPaged({ page: 1, limit: 100, status: 'all' })
    const schoolList = res.data || []
    totalCount.value = res.meta?.total ?? schoolList.length

    const profileResults = await Promise.allSettled(
      schoolList.map((s) => getSchoolProfile(s.schoolSlug))
    )

    rows.value = schoolList.map((s, idx) => {
      const pRes = profileResults[idx]
      const profile = pRes?.status === 'fulfilled' ? pRes.value : null
      const hasLogos = Boolean(profile?.logo_sekolah && profile?.logoPemda)
      const hasKopText = Boolean(profile?.kopBaris1 && profile?.kopBaris2)
      return {
        ...s,
        profile,
        profileError: pRes?.status === 'rejected',
        isKopComplete: hasLogos && hasKopText,
      }
    })
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    errorMessage.value = `${errCode}${err?.message || 'Gagal memuat data monitoring tenant.'}`
  } finally {
    loading.value = false
  }
}

function openCreateAdminModal(item) {
  adminTargetSchool.value = item
  adminError.value = ''
  adminForm.value = {
    identifier: '',
    name: '',
    email: '',
    password: '150590',
  }
}

async function submitCreateAdmin() {
  if (!adminTargetSchool.value) return
  adminError.value = ''
  adminSaving.value = true
  try {
    const data = await createSchoolAdminAccount(adminTargetSchool.value.schoolSlug, {
      identifier: adminForm.value.identifier,
      name: adminForm.value.name,
      email: adminForm.value.email || undefined,
      password: adminForm.value.password,
      mustSetPassword: true,
    })
    feedbackMessage.value = `Akun Admin TU "${data?.identifier || adminForm.value.identifier}" untuk ${adminTargetSchool.value.name} berhasil dibuat.`
    adminTargetSchool.value = null
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    adminError.value = `${errCode}${err?.message || 'Gagal membuat akun Admin TU.'}`
  } finally {
    adminSaving.value = false
  }
}

onMounted(() => {
  loadMonitoringData()
})
</script>
