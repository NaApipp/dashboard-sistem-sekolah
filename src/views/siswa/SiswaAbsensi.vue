<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Absensi Saya</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Riwayat kehadiran pribadi {{ studentName }} ({{ className }})
        </p>
      </div>
      <span class="px-3 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">
        Kehadiran: {{ attendanceRateText }}
      </span>
    </div>

    <!-- Ringkasan Kehadiran -->
    <section class="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
      <article class="bg-success-soft border border-border rounded-xl p-gutter-md">
        <span class="font-label text-label-sm text-on-success-soft">Hadir</span>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ summary.hadir }} Hari</p>
      </article>
      <article class="bg-primary-soft border border-border rounded-xl p-gutter-md">
        <span class="font-label text-label-sm text-on-primary-soft">Izin</span>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ summary.izin }} Hari</p>
      </article>
      <article class="bg-warning-soft border border-border rounded-xl p-gutter-md">
        <span class="font-label text-label-sm text-on-warning-soft">Sakit</span>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ summary.sakit }} Hari</p>
      </article>
      <article class="bg-surface-subtle border border-border rounded-xl p-gutter-md">
        <span class="font-label text-label-sm text-on-surface-subtle">Alpa</span>
        <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ summary.alpa }} Hari</p>
      </article>
    </section>

    <!-- Catatan Pengajuan Izin (Read-Only API Info) -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-start gap-3">
        <Info class="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div>
          <h2 class="font-headline text-title-md text-text-primary">Pengajuan Izin / Sakit Online</h2>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">
            Pada API backend saat ini, pencatatan dan koreksi absensi (Hadir, Izin, Sakit, Alpa) hanya dapat dilakukan oleh Wali Kelas atau Admin Sekolah. Silakan hubungi Wali Kelas untuk mengajukan izin atau sakit.
          </p>
        </div>
      </div>
      <span class="px-3 py-1 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm shrink-0 self-start sm:self-center">
        Belum Tersedia di API
      </span>
    </section>

    <!-- Filter Riwayat -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-wrap items-end gap-3">
      <label class="flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Status</span>
        <select
          v-model="filters.status"
          @change="fetchAttendances"
          class="rounded-md border border-border bg-background px-3 py-1.5 font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Status</option>
          <option value="hadir">Hadir</option>
          <option value="izin">Izin</option>
          <option value="sakit">Sakit</option>
          <option value="alpa">Alpa</option>
        </select>
      </label>
      <label class="flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Dari Tanggal</span>
        <input
          v-model="filters.startDate"
          type="date"
          @change="fetchAttendances"
          class="rounded-md border border-border bg-background px-3 py-1.5 font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        />
      </label>
      <label class="flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Sampai Tanggal</span>
        <input
          v-model="filters.endDate"
          type="date"
          @change="fetchAttendances"
          class="rounded-md border border-border bg-background px-3 py-1.5 font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        />
      </label>
      <button
        v-if="filters.status || filters.startDate || filters.endDate"
        type="button"
        @click="resetFilters"
        class="px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer"
      >
        Reset Filter
      </button>
    </section>

    <!-- Riwayat Kehadiran -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="p-gutter-md md:px-gutter-lg border-b border-border flex items-center justify-between">
        <h2 class="font-headline text-title-lg text-text-primary">Riwayat Presensi</h2>
        <span class="font-mono text-mono-sm text-text-secondary">{{ records.length }} catatan</span>
      </div>

      <div v-if="loading" class="p-12 text-center font-body text-body-sm text-text-secondary">
        Memuat data absensi...
      </div>

      <div v-else-if="error" class="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p class="font-body text-body-sm text-error">{{ error }}</p>
        <button
          type="button"
          @click="fetchAttendances"
          class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>

      <div v-else-if="records.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="py-3 px-4">Tanggal</th>
              <th class="py-3 px-4">Kelas</th>
              <th class="py-3 px-4">Status</th>
              <th class="py-3 px-4">Dicatat Oleh</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="att in records" :key="att.id">
              <td class="py-3 px-4 font-mono text-mono-sm whitespace-nowrap">{{ formatDate(att.date) }}</td>
              <td class="py-3 px-4 text-text-primary">{{ att.class?.name || className }}</td>
              <td class="py-3 px-4">
                <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm capitalize" :class="statusBadgeClass(att.status)">
                  {{ att.status }}
                </span>
              </td>
              <td class="py-3 px-4 text-text-secondary">
                {{ att.recordedByUser?.name || att.recordedByUser?.identifier || '-' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center font-body text-body-sm text-text-secondary">
        Belum ada catatan absensi yang sesuai dengan filter.
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { Info } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { getStudentAttendances } from '../../services/api/siswaPortal'

const auth = useAuthStore()
const ctx = inject('siswaContext')

const records = ref([])
const loading = ref(true)
const error = ref('')

const filters = reactive({
  status: '',
  startDate: '',
  endDate: '',
})

const studentName = computed(() => ctx.portalData.value?.profile?.name || auth.displayName || 'Siswa')
const className = computed(() => ctx.portalData.value?.class?.name || records.value[0]?.class?.name || '-')

const summary = computed(() => {
  const hasFilter = !!(filters.status || filters.startDate || filters.endDate)
  const portalSum = ctx.portalData.value?.attendanceSummary
  if (!hasFilter && portalSum && typeof portalSum.total === 'number' && portalSum.total > 0) {
    return portalSum
  }
  const counts = { hadir: 0, izin: 0, sakit: 0, alpa: 0, total: records.value.length }
  for (const r of records.value) {
    const key = String(r.status || '').toLowerCase()
    if (key in counts) counts[key] += 1
  }
  return counts
})

const attendanceRateText = computed(() => {
  const s = summary.value
  const total = s.total || s.hadir + s.izin + s.sakit + s.alpa
  if (!total) return '0%'
  return `${((s.hadir / total) * 100).toFixed(1).replace('.', ',')}%`
})

function statusBadgeClass(status) {
  const s = String(status || '').toLowerCase()
  if (s === 'hadir') return 'bg-success-soft text-on-success-soft'
  if (s === 'izin') return 'bg-primary-soft text-on-primary-soft'
  if (s === 'sakit') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

async function fetchAttendances() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (filters.status) params.status = filters.status
    if (filters.startDate) params.startDate = filters.startDate
    if (filters.endDate) params.endDate = filters.endDate
    const res = await getStudentAttendances(params)
    records.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat riwayat absensi.'
  } finally {
    loading.value = false
  }
}

function resetFilters() {
  filters.status = ''
  filters.startDate = ''
  filters.endDate = ''
  fetchAttendances()
}

onMounted(fetchAttendances)
</script>
