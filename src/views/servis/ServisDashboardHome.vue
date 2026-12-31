<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Ringkasan Operasional SIMS</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Pantau status tenant sekolah, distribusi langganan, dan aktivitas konsol Super Service.
        </p>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        <span class="font-mono text-mono-sm text-text-secondary">
          {{ lastUpdatedLabel }}
        </span>
        <button
          @click="loadDashboardData"
          :disabled="loading"
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer disabled:opacity-60"
        >
          <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': loading }" />
          Segarkan
        </button>
      </div>
    </div>

    <!-- API Error Banner -->
    <div
      v-if="errorMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-error/10 text-error border border-error/20 text-body-sm font-medium"
    >
      <span>{{ errorMessage }}</span>
      <button @click="errorMessage = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- 4 KPI Cards (from GET /api/v1/super-service/schools) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Total Sekolah</span>
          <div class="w-9 h-9 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
            <Building2 class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ totalCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm">
            DB Admin
          </span>
          <span class="text-text-secondary">Seluruh tenant terdaftar</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Sekolah Aktif (Paid)</span>
          <div class="w-9 h-9 rounded-lg bg-success-soft text-success flex items-center justify-center shrink-0">
            <CheckCircle2 class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ paidCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-success-soft text-on-success-soft font-label text-label-sm tabular-nums">
            {{ paidPercent }}%
          </span>
          <span class="text-text-secondary">Langganan aktif</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Sekolah Trial</span>
          <div class="w-9 h-9 rounded-lg bg-warning-soft text-warning flex items-center justify-center shrink-0">
            <Clock class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ trialCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-sm tabular-nums">
            {{ trialPercent }}%
          </span>
          <span class="text-text-secondary">Masa evaluasi</span>
        </div>
      </div>

      <div class="bg-surface rounded-xl border border-border p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="flex items-start justify-between gap-3">
          <span class="font-body text-body-sm text-text-secondary font-medium">Unpaid / Nonaktif</span>
          <div class="w-9 h-9 rounded-lg bg-surface-subtle text-text-secondary flex items-center justify-center shrink-0">
            <PauseCircle class="w-4 h-4" />
          </div>
        </div>
        <div class="font-display text-[36px] leading-none font-bold text-text-primary tabular-nums">
          {{ inactiveCount }}
        </div>
        <div class="flex items-center gap-2 text-body-sm">
          <span class="px-2 py-0.5 rounded-md bg-surface-subtle text-text-secondary font-label text-label-sm tabular-nums">
            {{ inactivePercent }}%
          </span>
          <span class="text-text-secondary">Arsip / Belum lunas</span>
        </div>
      </div>
    </div>

    <!-- Middle Grid: Status Distribution & Quick Actions -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-sm flex flex-col justify-between">
        <div class="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 class="font-display text-title-lg text-text-primary">Distribusi Status Tenant</h2>
            <p class="font-body text-body-sm text-text-secondary mt-0.5">
              Ringkasan langsung dari endpoint <span class="font-mono">GET /api/v1/super-service/schools</span>
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-md bg-accent-soft text-on-accent-soft font-label text-label-sm shrink-0">
            Live DB
          </span>
        </div>

        <div class="space-y-4">
          <div v-for="item in statusBreakdown" :key="item.label" class="space-y-1.5">
            <div class="flex items-center justify-between text-body-sm">
              <span class="font-label text-text-primary">{{ item.label }}</span>
              <span class="font-mono text-mono-sm text-text-secondary tabular-nums">
                {{ item.count }} ({{ item.percent }}%)
              </span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-surface-subtle overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-300"
                :class="item.barClass"
                :style="{ width: `${item.percentNum}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 bg-surface rounded-xl border border-border p-6 shadow-sm flex flex-col justify-between gap-4">
        <div>
          <h2 class="font-display text-title-lg text-text-primary">Aksi Cepat Super Service</h2>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">
            Operasi yang terhubung langsung dengan backend API.
          </p>
        </div>

        <div class="space-y-3">
          <router-link
            to="/super-service/buat-admin-kop"
            class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-primary-soft/60 hover:bg-primary-soft border border-primary/20 transition-colors"
          >
            <div class="min-w-0">
              <div class="font-label text-label-md text-primary">Kelola Profil, Kop Surat &amp; Admin TU</div>
              <div class="font-body text-body-sm text-text-secondary truncate">
                Upload logo, logo pemda, visi/misi, &amp; buat akun admin
              </div>
            </div>
            <ChevronRight class="w-4 h-4 text-primary shrink-0" />
          </router-link>

          <router-link
            to="/super-service/sekolah"
            class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-subtle/60 hover:bg-surface-subtle border border-border/70 transition-colors"
          >
            <div class="min-w-0">
              <div class="font-label text-label-md text-text-primary">Lihat Semua Sekolah Tenant</div>
              <div class="font-body text-body-sm text-text-secondary truncate">
                Filter status, cari nama sekolah, &amp; cek slug/dbName
              </div>
            </div>
            <ChevronRight class="w-4 h-4 text-text-secondary shrink-0" />
          </router-link>

          <router-link
            to="/super-service/keamanan"
            class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-subtle/60 hover:bg-surface-subtle border border-border/70 transition-colors"
          >
            <div class="min-w-0">
              <div class="font-label text-label-md text-text-primary">Profil &amp; Keamanan Akun</div>
              <div class="font-body text-body-sm text-text-secondary truncate">
                {{ authStore.displayName }} • Ubah kata sandi konsol
              </div>
            </div>
            <ChevronRight class="w-4 h-4 text-text-secondary shrink-0" />
          </router-link>
        </div>
      </div>
    </div>

    <!-- Bottom Grid: Schools from API & Recent Service Activities -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-sm">
        <div class="flex items-center justify-between gap-3 mb-4">
          <h2 class="font-display text-title-lg text-text-primary">Daftar Sekolah Terdaftar</h2>
          <router-link to="/super-service/sekolah" class="font-label text-label-md text-primary hover:underline">
            Lihat Semua
          </router-link>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-border text-text-secondary font-label text-label-sm">
                <th class="py-2.5 pr-4 font-medium">Nama Sekolah</th>
                <th class="py-2.5 px-3 font-medium">School Slug</th>
                <th class="py-2.5 px-3 font-medium">Status</th>
                <th class="py-2.5 pl-3 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border/70">
              <tr v-if="loading && schools.length === 0">
                <td colspan="4" class="py-6 text-center text-body-sm text-text-secondary">
                  Memuat daftar sekolah dari API...
                </td>
              </tr>
              <tr v-for="school in topFiveSchools" :key="school.id" class="hover:bg-surface-subtle/40 transition-colors">
                <td class="py-3 pr-4">
                  <div class="font-label text-label-md text-text-primary">{{ school.name }}</div>
                  <div class="font-mono text-[11px] text-text-secondary">{{ school.dbName || school.id }}</div>
                </td>
                <td class="py-3 px-3 font-mono text-mono-sm text-primary whitespace-nowrap">{{ school.schoolSlug }}</td>
                <td class="py-3 px-3 whitespace-nowrap">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm capitalize"
                    :class="statusBadgeClass(school.status)"
                  >
                    {{ school.status }}
                  </span>
                </td>
                <td class="py-3 pl-3 text-right whitespace-nowrap">
                  <router-link
                    :to="{ path: '/super-service/buat-admin-kop', query: { schoolSlug: school.schoolSlug } }"
                    class="font-label text-label-sm text-primary hover:underline"
                  >
                    Kelola
                  </router-link>
                </td>
              </tr>
              <tr v-if="!loading && topFiveSchools.length === 0">
                <td colspan="4" class="py-6 text-center text-body-sm text-text-secondary">
                  Belum ada data sekolah dari API.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lg:col-span-5 bg-surface rounded-xl border border-border p-6 shadow-sm">
        <h2 class="font-display text-title-lg text-text-primary mb-4">Aktivitas Servis Terakhir</h2>
        <div class="space-y-3">
          <div
            v-for="log in servisStore.activityLogs.slice(0, 4)"
            :key="log.id"
            class="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle/60 border border-border/70"
          >
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              :class="logIconStyle(log.type)"
            >
              <PlusCircle v-if="log.type === 'info'" class="w-4 h-4" />
              <SlidersHorizontal v-else-if="log.type === 'module'" class="w-4 h-4" />
              <KeyRound v-else class="w-4 h-4" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="font-label text-label-md text-text-primary leading-snug">{{ log.title }}</div>
              <div class="font-body text-body-sm text-text-secondary mt-0.5">
                {{ log.actor }} • {{ log.time }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useServisStore } from '../../stores/servis'
import { getSuperServiceSchoolsPaged } from '../../services/api/superService'
import {
  Building2,
  CheckCircle2,
  Clock,
  PauseCircle,
  PlusCircle,
  SlidersHorizontal,
  KeyRound,
  RefreshCw,
  ChevronRight,
  X,
} from 'lucide-vue-next'

const authStore = useAuthStore()
const servisStore = useServisStore()

const schools = ref([])
const totalFromMeta = ref(0)
const loading = ref(false)
const errorMessage = ref('')
const lastUpdatedLabel = ref('Memuat data...')

const totalCount = computed(() => Math.max(totalFromMeta.value, schools.value.length))
const paidCount = computed(
  () => schools.value.filter((s) => ['paid', 'active', 'aktif'].includes((s.status || '').toLowerCase())).length
)
const trialCount = computed(
  () => schools.value.filter((s) => (s.status || '').toLowerCase() === 'trial').length
)
const inactiveCount = computed(
  () => Math.max(0, schools.value.length - paidCount.value - trialCount.value)
)

function calcPercent(part, total) {
  if (!total) return '0,0'
  return ((part / total) * 100).toFixed(1).replace('.', ',')
}

const paidPercent = computed(() => calcPercent(paidCount.value, schools.value.length))
const trialPercent = computed(() => calcPercent(trialCount.value, schools.value.length))
const inactivePercent = computed(() => calcPercent(inactiveCount.value, schools.value.length))

const statusBreakdown = computed(() => {
  const total = schools.value.length || 1
  return [
    {
      label: 'Paid / Aktif',
      count: paidCount.value,
      percent: paidPercent.value,
      percentNum: Math.round((paidCount.value / total) * 100),
      barClass: 'bg-success',
    },
    {
      label: 'Trial',
      count: trialCount.value,
      percent: trialPercent.value,
      percentNum: Math.round((trialCount.value / total) * 100),
      barClass: 'bg-warning',
    },
    {
      label: 'Unpaid / Nonaktif',
      count: inactiveCount.value,
      percent: inactivePercent.value,
      percentNum: Math.round((inactiveCount.value / total) * 100),
      barClass: 'bg-text-muted',
    },
  ]
})

const topFiveSchools = computed(() => schools.value.slice(0, 5))

function statusBadgeClass(status) {
  const s = (status || '').toLowerCase()
  if (s === 'paid' || s === 'aktif' || s === 'active') return 'bg-success-soft text-on-success-soft'
  if (s === 'trial') return 'bg-warning-soft text-on-warning-soft'
  if (s === 'unpaid' || s === 'locked') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

function logIconStyle(type) {
  if (type === 'info') return 'bg-primary-soft text-primary'
  if (type === 'module') return 'bg-accent-soft text-on-accent-soft'
  return 'bg-warning-soft text-warning'
}

async function loadDashboardData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [schoolsRes] = await Promise.all([
      getSuperServiceSchoolsPaged({ page: 1, limit: 100, status: 'all' }),
      authStore.fetchMe(),
    ])
    schools.value = schoolsRes.data
    totalFromMeta.value = schoolsRes.meta?.total ?? schoolsRes.data.length
    const now = new Date()
    lastUpdatedLabel.value = `Pembaruan: ${now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB`
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    errorMessage.value = `${errCode}${err?.message || 'Gagal memuat ringkasan Super Service dari API.'}`
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadDashboardData()
})
</script>
