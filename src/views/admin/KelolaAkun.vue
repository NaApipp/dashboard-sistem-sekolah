<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Matriks Peran &amp; Hak Akses</h1>
        <p class="font-body text-body-md text-text-secondary">
          Atur izin akses modul untuk Kepala Sekolah, Admin TU, Wali Kelas, Guru Mapel, dan Siswa.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          :disabled="loading"
          @click="loadRoleCounts"
          class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors disabled:opacity-50"
        >
          {{ loading ? 'Memuat...' : 'Refresh Jumlah' }}
        </button>
        <router-link
          :to="accountsTablePath"
          class="inline-flex items-center px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md shadow-sm transition-colors"
        >
          Buka Kelola Akun
        </router-link>
      </div>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/30 bg-error/10 text-error font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Tabel Matriks Peran -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-5 py-3.5 font-label text-label-sm text-on-surface-subtle">Peran Sistem</th>
              <th class="px-5 py-3.5 font-label text-label-sm text-on-surface-subtle">Jumlah Akun</th>
              <th class="px-5 py-3.5 font-label text-label-sm text-on-surface-subtle">Cakupan Akses Utama</th>
              <th class="px-5 py-3.5 font-label text-label-sm text-on-surface-subtle text-right">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="row in roleMatrixRows" :key="row.role" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-5 py-4 font-medium text-text-primary">{{ row.label }}</td>
              <td class="px-5 py-4 font-mono text-mono-sm tabular-nums text-text-primary">
                <span v-if="loading" class="text-text-secondary">...</span>
                <span v-else-if="roleErrors[row.role]" class="text-error" :title="roleErrors[row.role]">!</span>
                <span v-else>{{ formatCount(roleCounts[row.role]) }}</span>
              </td>
              <td class="px-5 py-4 text-text-secondary">{{ row.scope }}</td>
              <td class="px-5 py-4 text-right">
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                  Aktif
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getAccounts } from '../../services/api/account'

const route = useRoute()
const ROLES = ['admin', 'principal', 'teacher', 'student']

const schoolSlug = computed(() => {
  const fromRoute = route.params?.schoolSlug || route.params?.slug
  if (fromRoute) return String(fromRoute)
  const match = window.location.pathname.match(/^\/([^/]+)\/sekolah\//)
  return match ? match[1] : 'sma-testing-new'
})

const accountsTablePath = computed(() => `/${schoolSlug.value}/sekolah/akun`)

const loading = ref(false)
const errorMessage = ref('')
let activeRequestId = 0

const createCountMap = () => ({
  admin: 0,
  principal: 0,
  teacher: 0,
  student: 0,
})

const createErrorMap = () => ({
  admin: '',
  principal: '',
  teacher: '',
  student: '',
})

const roleCounts = ref(createCountMap())
const roleErrors = ref(createErrorMap())

const roleMatrixRows = [
  {
    role: 'admin',
    label: 'Admin Sekolah / TU',
    scope: 'Data Induk, Impor Excel, Kelola Akun, Jadwal, Pengaturan',
  },
  {
    role: 'principal',
    label: 'Kepala Sekolah',
    scope: 'Monitoring Eksekutif, Rapor, Laporan & Pengumuman',
  },
  {
    role: 'teacher',
    label: 'Guru & Wali Kelas',
    scope: 'Absensi Kelas, Input Nilai, Rapor & Jadwal Mengajar',
  },
  {
    role: 'student',
    label: 'Siswa',
    scope: 'Jadwal Pribadi, Kehadiran, Nilai & Rapor Digital',
  },
]

const formatCount = (val) => new Intl.NumberFormat('id-ID').format(Number(val) || 0)

const extractTotal = (res) => {
  const candidates = [
    res?.meta?.total,
    res?.data?.meta?.total,
    res?.total,
    res?.data?.total,
  ]

  for (const raw of candidates) {
    if (raw !== undefined && raw !== null && raw !== '') {
      const num = Number(raw)
      if (!Number.isNaN(num)) return num
    }
  }

  const rows = Array.isArray(res)
    ? res
    : (res?.data?.items || res?.data || res?.items || [])

  return Array.isArray(rows) ? rows.length : 0
}

const fetchRoleTotal = async (role, slug) => {
  const params = { role, page: 1, limit: 1 }
  const res =
    getAccounts.length >= 2
      ? await getAccounts(params, { schoolSlug: slug })
      : await getAccounts(params)

  return extractTotal(res)
}

const loadRoleCounts = async () => {
  const requestId = ++activeRequestId
  const slug = schoolSlug.value

  loading.value = true
  errorMessage.value = ''

  try {
    const settled = await Promise.allSettled(
      ROLES.map((role) => fetchRoleTotal(role, slug))
    )

    if (requestId !== activeRequestId) return

    const nextCounts = { ...roleCounts.value }
    const nextErrors = createErrorMap()
    const failedRoles = []
    let hasUnauthorized = false

    settled.forEach((item, idx) => {
      const role = ROLES[idx]
      if (item.status === 'fulfilled') {
        nextCounts[role] = item.value
      } else {
        failedRoles.push(role)
        const err = item.reason
        const status = err?.status || err?.response?.status
        if (status === 401) {
          hasUnauthorized = true
        }
        nextErrors[role] = err?.message || 'Gagal memuat'
      }
    })

    roleCounts.value = nextCounts
    roleErrors.value = nextErrors

    if (hasUnauthorized) {
      errorMessage.value = 'Sesi berakhir (401). Silakan login ulang untuk memuat jumlah akun.'
    } else if (failedRoles.length === ROLES.length) {
      errorMessage.value = 'Gagal memuat jumlah akun per peran dari server.'
    } else if (failedRoles.length > 0) {
      errorMessage.value = `Sebagian peran gagal dimuat (${failedRoles.join(', ')}).`
    }
  } catch (err) {
    if (requestId !== activeRequestId) return
    errorMessage.value = err?.message || 'Gagal memuat jumlah akun per peran.'
  } finally {
    if (requestId === activeRequestId) {
      loading.value = false
    }
  }
}

watch(schoolSlug, () => {
  roleCounts.value = createCountMap()
  roleErrors.value = createErrorMap()
  loadRoleCounts()
})

onMounted(() => {
  loadRoleCounts()
})
</script>