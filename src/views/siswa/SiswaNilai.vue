<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Nilai Akademik — {{ studentName }}</h1>
        <p class="font-body text-body-sm text-text-secondary">Rekapitulasi nilai Tugas, UTS, UAS, dan capaian KKM</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <select
          v-model="filters.semester"
          @change="fetchGrades"
          aria-label="Pilih Semester"
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Semester</option>
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>
        <select
          v-model="filters.type"
          @change="fetchGrades"
          aria-label="Pilih Jenis Nilai"
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary focus:border-primary focus:ring-primary"
        >
          <option value="">Semua Jenis</option>
          <option value="tugas">Tugas</option>
          <option value="uts">UTS</option>
          <option value="uas">UAS</option>
        </select>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat nilai akademik...
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <p class="font-headline text-title-md text-error">Gagal Memuat Nilai</p>
        <p class="font-body text-body-sm text-text-secondary mt-1">{{ error }}</p>
      </div>
      <button
        type="button"
        @click="fetchGrades"
        class="px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer"
      >
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <!-- KPI Nilai -->
      <section class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        <article class="bg-primary-soft border border-border rounded-xl p-gutter-md">
          <span class="font-label text-label-sm text-on-primary-soft">Rata-Rata Keseluruhan</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ averageText }}</p>
          <span class="font-body text-label-sm text-on-primary-soft">{{ rawGrades.length }} input nilai</span>
        </article>
        <article class="bg-success-soft border border-border rounded-xl p-gutter-md">
          <span class="font-label text-label-sm text-on-success-soft">Ketuntasan KKM (≥ 75)</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums">{{ kkmSummary }}</p>
          <span class="font-body text-label-sm text-on-success-soft">Berdasarkan rata-rata per mapel</span>
        </article>
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Nilai Tertinggi</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums truncate">{{ highestGradeText }}</p>
          <span class="font-body text-label-sm text-text-secondary truncate">{{ highestSubjectText }}</span>
        </article>
      </section>

      <!-- Tabel Nilai Rinci per Mapel -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-headline text-title-lg text-text-primary">Rincian Nilai per Mata Pelajaran</h2>
          <span class="font-mono text-mono-sm text-text-secondary">KKM: 75</span>
        </div>

        <div v-if="groupedRows.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">Mata Pelajaran</th>
                <th class="py-3 px-4">Guru Pengampu</th>
                <th class="py-3 px-4 text-center">Semester</th>
                <th class="py-3 px-4 text-center">Tugas</th>
                <th class="py-3 px-4 text-center">UTS</th>
                <th class="py-3 px-4 text-center">UAS</th>
                <th class="py-3 px-4 text-right">Rata-Rata</th>
                <th class="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="row in groupedRows" :key="row.key">
                <td class="py-3 px-4">
                  <p class="font-label text-label-md text-text-primary">{{ row.subjectName }}</p>
                  <p v-if="row.subjectCode" class="font-mono text-mono-sm text-text-secondary">{{ row.subjectCode }}</p>
                </td>
                <td class="py-3 px-4 text-text-secondary">{{ row.teacherName }}</td>
                <td class="py-3 px-4 text-center capitalize text-text-secondary">{{ row.semester }}</td>
                <td class="py-3 px-4 text-center tabular-nums">{{ row.tugasText }}</td>
                <td class="py-3 px-4 text-center tabular-nums">{{ row.utsText }}</td>
                <td class="py-3 px-4 text-center tabular-nums">{{ row.uasText }}</td>
                <td
                  class="py-3 px-4 text-right font-headline text-title-md tabular-nums"
                  :class="row.average >= 75 ? 'text-primary' : 'text-error'"
                >
                  {{ formatScore(row.average) }}
                </td>
                <td class="py-3 px-4 text-center">
                  <span
                    class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap"
                    :class="row.average >= 88 ? 'bg-success-soft text-on-success-soft' : row.average >= 75 ? 'bg-primary-soft text-on-primary-soft' : 'bg-warning-soft text-on-warning-soft'"
                  >
                    {{ row.statusLabel }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="p-12 text-center font-body text-body-sm text-text-secondary">
          Belum ada data nilai yang tersedia untuk filter ini.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { getStudentGrades } from '../../services/api/siswaPortal'

const auth = useAuthStore()
const ctx = inject('siswaContext')

const rawGrades = ref([])
const loading = ref(true)
const error = ref('')

const filters = reactive({
  semester: '',
  type: '',
})

const studentName = computed(() => ctx.portalData.value?.profile?.name || auth.displayName || 'Siswa')

function avg(arr) {
  if (!arr.length) return null
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

function formatScore(val) {
  if (val === null || val === undefined || Number.isNaN(val)) return '-'
  return Number(val).toFixed(1).replace('.', ',')
}

const groupedRows = computed(() => {
  const map = new Map()
  for (const g of rawGrades.value) {
    const subjectId = g.subjectId || g.subject?.id || g.subject?.name || 'unknown'
    const semester = g.semester || '-'
    const key = `${subjectId}_${semester}`
    if (!map.has(key)) {
      map.set(key, {
        key,
        subjectName: g.subject?.name || 'Mata Pelajaran',
        subjectCode: g.subject?.code || '',
        teacherName: g.teacher?.name || '-',
        semester,
        tugas: [],
        uts: [],
        uas: [],
        all: [],
      })
    }
    const entry = map.get(key)
    const score = Number(g.score)
    if (!Number.isNaN(score)) {
      entry.all.push(score)
      const type = String(g.type || '').toLowerCase()
      if (type === 'tugas') entry.tugas.push(score)
      else if (type === 'uts') entry.uts.push(score)
      else if (type === 'uas') entry.uas.push(score)
    }
  }

  return [...map.values()].map((entry) => {
    const average = avg(entry.all) ?? 0
    return {
      key: entry.key,
      subjectName: entry.subjectName,
      subjectCode: entry.subjectCode,
      teacherName: entry.teacherName,
      semester: entry.semester,
      tugasText: formatScore(avg(entry.tugas)),
      utsText: formatScore(avg(entry.uts)),
      uasText: formatScore(avg(entry.uas)),
      average,
      statusLabel: average >= 88 ? 'Tuntas (A)' : average >= 75 ? 'Tuntas (B)' : 'Perlu Remedial',
    }
  })
})

const averageText = computed(() => {
  const valid = rawGrades.value.map((g) => Number(g.score)).filter((n) => !Number.isNaN(n))
  if (valid.length === 0) return '-'
  return formatScore(avg(valid))
})

const kkmSummary = computed(() => {
  if (groupedRows.value.length === 0) return '0 / 0 Mapel'
  const passed = groupedRows.value.filter((r) => r.average >= 75).length
  return `${passed} / ${groupedRows.value.length} Mapel`
})

const highestItem = computed(() => {
  const valid = rawGrades.value.filter((g) => !Number.isNaN(Number(g.score)))
  if (valid.length === 0) return null
  return [...valid].sort((a, b) => Number(b.score) - Number(a.score))[0]
})

const highestGradeText = computed(() => (highestItem.value ? String(highestItem.value.score) : '-'))
const highestSubjectText = computed(() => {
  if (!highestItem.value) return 'Belum ada nilai'
  const type = String(highestItem.value.type || '').toUpperCase()
  return `${highestItem.value.subject?.name || 'Mapel'}${type ? ` (${type})` : ''}`
})

async function fetchGrades() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (filters.semester) params.semester = filters.semester
    if (filters.type) params.type = filters.type
    const res = await getStudentGrades(params)
    rawGrades.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat nilai akademik.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchGrades)
</script>
