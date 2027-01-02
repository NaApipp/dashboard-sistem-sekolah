<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Manajemen Sekolah Tenant</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Daftar sekolah dari DB admin beserta <span class="font-mono text-body-sm">schoolSlug</span> dan status langganan ({{ totalCount }} Institusi).
        </p>
      </div>
      <button
        @click="fetchSchools"
        :disabled="loading"
        type="button"
        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-text-primary transition-colors self-start sm:self-auto cursor-pointer disabled:opacity-60"
      >
        <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': loading }" />
        Segarkan
      </button>
    </div>

    <!-- Filter Toolbar -->
    <div class="bg-surface rounded-xl border border-border p-4 shadow-sm">
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div class="sm:col-span-6 relative">
          <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama sekolah..."
            @keyup.enter="onFilterChange"
            class="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary/20"
          />
        </div>

        <div class="sm:col-span-4">
          <select
            v-model="statusFilter"
            @change="onFilterChange"
            class="w-full px-3 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
          >
            <option value="all">Semua Status</option>
            <option value="paid">Paid (Aktif)</option>
            <option value="trial">Trial</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div class="sm:col-span-2">
          <button
            @click="onFilterChange"
            :disabled="loading"
            type="button"
            class="w-full px-3.5 py-2 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            Cari
          </button>
        </div>
      </div>
    </div>

    <!-- Error Banner -->
    <div
      v-if="errorMessage"
      class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-error/10 text-error border border-error/20 text-body-sm font-medium"
    >
      <span>{{ errorMessage }}</span>
      <button @click="errorMessage = ''" type="button">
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
              <th class="py-3.5 px-4 font-medium">School Slug</th>
              <th class="py-3.5 px-4 font-medium">Database Tenant</th>
              <th class="py-3.5 px-4 font-medium">Status</th>
              <th class="py-3.5 px-5 text-right font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border/70">
            <tr v-if="loading && schools.length === 0">
              <td colspan="5" class="py-10 text-center text-body-sm text-text-secondary">
                Memuat data sekolah dari API...
              </td>
            </tr>
            <tr
              v-for="school in schools"
              :key="school.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="py-4 px-5 whitespace-nowrap">
                <div class="font-label text-label-md text-text-primary">{{ school.name }}</div>
                <div class="font-mono text-[11px] text-text-secondary mt-0.5">ID: {{ school.id }}</div>
              </td>
              <td class="py-4 px-4 font-mono text-mono-sm text-primary whitespace-nowrap">
                <div class="inline-flex items-center gap-2">
                  <span>{{ school.schoolSlug }}</span>
                  <button
                    @click="copyLoginUrl(school.schoolSlug)"
                    type="button"
                    :title="`Salin ${buildLoginUrl(school.schoolSlug)}`"
                    class="p-1 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-secondary hover:text-primary transition-colors cursor-pointer"
                  >
                    <Check v-if="copiedSlug === school.schoolSlug" class="w-3.5 h-3.5 text-success" />
                    <Copy v-else class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
              <td class="py-4 px-4 font-mono text-mono-sm text-text-secondary whitespace-nowrap">
                {{ school.dbName || '-' }}
              </td>
              <td class="py-4 px-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm capitalize"
                  :class="statusBadgeClass(school.status)"
                >
                  {{ school.status }}
                </span>
              </td>
              <td class="py-4 px-5 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-3">
                  <router-link
                    :to="{ path: '/super-service/buat-admin-kop', query: { schoolSlug: school.schoolSlug } }"
                    class="font-label text-label-md text-primary hover:underline"
                  >
                    Kelola Profil &amp; Admin
                  </router-link>
                </div>
              </td>
            </tr>
            <tr v-if="!loading && schools.length === 0">
              <td colspan="5" class="py-10 text-center text-body-sm text-text-secondary">
                Tidak ada sekolah yang ditemukan.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div
        v-if="totalPages > 1"
        class="px-5 py-3.5 border-t border-border flex items-center justify-between gap-3 bg-surface-subtle/30"
      >
        <span class="font-body text-body-sm text-text-secondary">
          Halaman {{ page }} dari {{ totalPages }} ({{ totalCount }} sekolah)
        </span>
        <div class="flex items-center gap-2">
          <button
            @click="goToPage(page - 1)"
            :disabled="page <= 1 || loading"
            type="button"
            class="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary disabled:opacity-50 cursor-pointer"
          >
            Sebelumnya
          </button>
          <button
            @click="goToPage(page + 1)"
            :disabled="page >= totalPages || loading"
            type="button"
            class="px-3 py-1.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary disabled:opacity-50 cursor-pointer"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getSuperServiceSchoolsPaged } from '../../services/api/superService'
import { Search, RefreshCw, X, Copy, Check } from 'lucide-vue-next'

const schools = ref([])
const loading = ref(false)
const errorMessage = ref('')
const searchQuery = ref('')
const statusFilter = ref('all')
const page = ref(1)
const limit = ref(50)
const totalCount = ref(0)
const copiedSlug = ref('')
let copyTimer = null

function buildLoginUrl(schoolSlug) {
  return `${window.location.origin}/${schoolSlug}/auth/login`
}

function copyLoginUrl(schoolSlug) {
  if (!schoolSlug) return
  navigator.clipboard?.writeText(buildLoginUrl(schoolSlug))
  copiedSlug.value = schoolSlug
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedSlug.value = ''
  }, 1500)
}

const totalPages = computed(() => Math.max(1, Math.ceil(totalCount.value / limit.value)))

function statusBadgeClass(status) {
  const s = (status || '').toLowerCase()
  if (s === 'paid' || s === 'aktif' || s === 'active') return 'bg-success-soft text-on-success-soft'
  if (s === 'trial') return 'bg-warning-soft text-on-warning-soft'
  if (s === 'unpaid' || s === 'locked') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

async function fetchSchools() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getSuperServiceSchoolsPaged({
      page: page.value,
      limit: limit.value,
      search: searchQuery.value,
      status: statusFilter.value,
    })
    schools.value = res.data
    totalCount.value = res.meta?.total ?? res.data.length
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    errorMessage.value = `${errCode}${err?.message || 'Gagal memuat daftar sekolah.'}`
  } finally {
    loading.value = false
  }
}

function onFilterChange() {
  page.value = 1
  fetchSchools()
}

function goToPage(newPage) {
  if (newPage < 1 || newPage > totalPages.value) return
  page.value = newPage
  fetchSchools()
}

onMounted(() => {
  fetchSchools()
})
</script>
