<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Rekapitulasi Absensi Sekolah</h1>
        <p class="font-body text-body-md text-text-secondary">Pantau kehadiran harian siswa di seluruh rombel berdasarkan data API absensi.</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <input
          v-model="selectedDate"
          @change="loadData"
          type="date"
          aria-label="Tanggal Absensi"
          class="px-3 py-2 rounded-md border border-border bg-surface font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
        <button
          @click="loadData"
          :disabled="loading"
          type="button"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': loading }" />
          <span>Muat Ulang</span>
        </button>
      </div>
    </div>

    <!-- 4 KPI Cards -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Kehadiran Siswa</span>
        <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ attendanceRateLabel }}</span>
        <span class="font-body text-body-sm text-success font-medium">{{ summary.hadir }} Hadir dari {{ summary.total }} rekaman</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Sakit / Izin</span>
        <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ summary.sakit + summary.izin }}</span>
        <span class="font-body text-body-sm text-text-secondary">{{ summary.sakit }} Sakit • {{ summary.izin }} Izin</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Tanpa Keterangan (Alfa)</span>
        <span class="font-headline text-headline-lg text-error tabular-nums">{{ summary.alpa }}</span>
        <span class="font-body text-body-sm text-text-secondary">Perlu tindak lanjut wali kelas</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Rombel Tercatat</span>
        <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ recordedClassCount }}</span>
        <span class="font-body text-body-sm text-text-secondary">dari {{ kelasList.length }} total rombel aktif</span>
      </article>
    </section>

    <!-- Status Absensi per Kelas -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 class="font-headline text-title-lg text-text-primary">Status Absensi per Kelas</h2>
        <select
          v-model="selectedClassId"
          aria-label="Filter Kelas"
          class="px-3 py-1.5 rounded-md border border-border bg-background font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Kelas</option>
          <option v-for="k in kelasList" :key="k.id" :value="k.id">{{ k.name }}</option>
        </select>
      </div>

      <div v-if="loading" class="p-12 text-center text-text-secondary">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3"></div>
        <p class="text-body-sm">Memuat rekap absensi...</p>
      </div>
      <div v-else-if="error" class="p-8 text-center space-y-3">
        <p class="text-body-sm text-error">{{ error }}</p>
        <button @click="loadData" type="button" class="px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-sm cursor-pointer">Coba Lagi</button>
      </div>
      <div v-else-if="filteredRows.length === 0" class="p-12 text-center text-text-secondary space-y-2">
        <CalendarCheck class="w-10 h-10 text-text-muted mx-auto" />
        <p class="font-headline text-title-md text-text-primary">Belum ada data rombel atau absensi</p>
        <p class="text-body-sm">Pilih tanggal lain atau pastikan guru/wali kelas sudah menginput absensi.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="px-5 py-3">Kelas / Rombel</th>
              <th class="px-5 py-3">Wali Kelas</th>
              <th class="px-5 py-3 tabular-nums">Hadir</th>
              <th class="px-5 py-3 tabular-nums">Sakit / Izin</th>
              <th class="px-5 py-3 tabular-nums">Alfa</th>
              <th class="px-5 py-3">Status Input</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="row in filteredRows" :key="row.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-5 py-3 font-medium text-text-primary">{{ row.name }}</td>
              <td class="px-5 py-3 text-text-secondary">{{ row.homeroomName }}</td>
              <td class="px-5 py-3 tabular-nums font-medium" :class="row.total > 0 ? 'text-text-primary' : 'text-text-muted'">
                {{ row.total > 0 ? `${row.hadir} / ${row.total}` : '—' }}
              </td>
              <td class="px-5 py-3 tabular-nums">{{ row.total > 0 ? row.sakit + row.izin : '—' }}</td>
              <td class="px-5 py-3 tabular-nums" :class="row.alpa > 0 ? 'text-error font-medium' : ''">
                {{ row.total > 0 ? row.alpa : '—' }}
              </td>
              <td class="px-5 py-3">
                <span
                  v-if="row.total === 0"
                  class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm"
                >
                  Belum Input
                </span>
                <span
                  v-else-if="row.alpa > 0"
                  class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm"
                >
                  Perlu Konfirmasi
                </span>
                <span
                  v-else
                  class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm"
                >
                  Lengkap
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
import { ref, computed, onMounted } from 'vue'
import { getAttendances } from '../../services/api/attendance'
import { getKelasList } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'
import { CalendarCheck, RefreshCw } from 'lucide-vue-next'

const loading = ref(true)
const error = ref('')
const selectedDate = ref(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }))
const selectedClassId = ref('')
const kelasList = ref([])
const attendanceList = ref([])
const guruMap = ref({})

function extractItems(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.items)) return res.items
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.data?.items)) return res.data.items
  return []
}

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const [kRes, gRes, aRes] = await Promise.all([
      getKelasList({ limit: 100 }),
      getGuruList({ limit: 100 }),
      getAttendances({ date: selectedDate.value, limit: 100 })
    ])

    const gMap = {}
    for (const g of extractItems(gRes)) {
      gMap[g.id || g._id] = g.name || g.nama || '-'
    }
    guruMap.value = gMap

    kelasList.value = extractItems(kRes).map(k => ({
      id: k.id || k._id,
      name: k.name || k.kelas || '-',
      homeroomName:
        k.homeroomTeacher?.name ||
        gMap[k.homeroomTeacherId] ||
        k.homeroomTeacherName ||
        k.waliKelas ||
        'Belum Ditugaskan'
    }))

    attendanceList.value = extractItems(aRes)
  } catch (err) {
    error.value = err.message || 'Gagal memuat data absensi dari server.'
  } finally {
    loading.value = false
  }
}

const summary = computed(() => {
  const counts = { total: 0, hadir: 0, sakit: 0, izin: 0, alpa: 0 }
  for (const a of attendanceList.value) {
    counts.total++
    const s = String(a.status || '').toLowerCase()
    if (s === 'hadir') counts.hadir++
    else if (s === 'sakit') counts.sakit++
    else if (s === 'izin') counts.izin++
    else if (s === 'alpa' || s === 'alpha') counts.alpa++
  }
  return counts
})

const attendanceRateLabel = computed(() => {
  if (summary.value.total === 0) return '—'
  const pct = (summary.value.hadir / summary.value.total) * 100
  return `${pct.toFixed(1).replace('.', ',')}%`
})

const rows = computed(() => {
  const statsByClass = {}
  for (const a of attendanceList.value) {
    const cid = a.classId || a.class?.id || a.class?._id || ''
    if (!statsByClass[cid]) {
      statsByClass[cid] = { total: 0, hadir: 0, sakit: 0, izin: 0, alpa: 0 }
    }
    statsByClass[cid].total++
    const s = String(a.status || '').toLowerCase()
    if (s === 'hadir') statsByClass[cid].hadir++
    else if (s === 'sakit') statsByClass[cid].sakit++
    else if (s === 'izin') statsByClass[cid].izin++
    else if (s === 'alpa' || s === 'alpha') statsByClass[cid].alpa++
  }

  return kelasList.value.map(k => ({
    ...k,
    ...(statsByClass[k.id] || { total: 0, hadir: 0, sakit: 0, izin: 0, alpa: 0 })
  }))
})

const recordedClassCount = computed(() => rows.value.filter(r => r.total > 0).length)

const filteredRows = computed(() => {
  if (!selectedClassId.value) return rows.value
  return rows.value.filter(r => r.id === selectedClassId.value)
})

onMounted(loadData)
</script>
