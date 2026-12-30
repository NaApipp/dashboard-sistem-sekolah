<script setup>
import { computed, ref, onMounted } from 'vue'
import { getPrincipalGrades } from '../../services/api/kepsek'

const semesterFilter = ref('')
const typeFilter = ref('')
const activeFilter = ref('all')
const searchQuery = ref('')
const grades = ref([])
const loading = ref(true)
const error = ref('')

const KKM = 75

const validScores = computed(() =>
  grades.value.map((g) => Number(g.score)).filter((n) => !Number.isNaN(n))
)

const schoolAvg = computed(() => {
  if (!validScores.value.length) return null
  return validScores.value.reduce((a, b) => a + b, 0) / validScores.value.length
})

const kkmStats = computed(() => {
  const total = validScores.value.length
  if (!total) return { passPct: 0, passCount: 0, gradeAPct: 0, gradeACount: 0, failPct: 0, failCount: 0 }
  const passCount = validScores.value.filter((s) => s >= KKM).length
  const gradeACount = validScores.value.filter((s) => s >= 90).length
  const failCount = total - passCount
  return {
    passCount,
    passPct: (passCount / total) * 100,
    gradeACount,
    gradeAPct: (gradeACount / total) * 100,
    failCount,
    failPct: (failCount / total) * 100,
  }
})

const levelStats = computed(() => {
  const map = new Map()
  for (const g of grades.value) {
    const score = Number(g.score)
    if (Number.isNaN(score)) continue
    const grade = g.class?.grade || 'Lainnya'
    if (!map.has(grade)) map.set(grade, { grade, sum: 0, count: 0 })
    const entry = map.get(grade)
    entry.sum += score
    entry.count += 1
  }
  return [...map.values()]
    .map((e) => ({ grade: e.grade, avg: e.sum / e.count }))
    .sort((a, b) => String(a.grade).localeCompare(String(b.grade)))
})

const topClasses = computed(() => {
  const map = new Map()
  for (const g of grades.value) {
    const score = Number(g.score)
    if (Number.isNaN(score)) continue
    const name = g.class?.name || 'Tanpa Kelas'
    if (!map.has(name)) map.set(name, { name, sum: 0, count: 0, pass: 0 })
    const entry = map.get(name)
    entry.sum += score
    entry.count += 1
    if (score >= KKM) entry.pass += 1
  }
  return [...map.values()]
    .map((e) => ({
      name: e.name,
      avg: e.sum / e.count,
      passRate: (e.pass / e.count) * 100,
    }))
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 3)
})

const subjectRows = computed(() => {
  const map = new Map()
  for (const g of grades.value) {
    const score = Number(g.score)
    if (Number.isNaN(score)) continue
    const id = g.subjectId || g.subject?.id || g.subject?.name || 'unknown'
    if (!map.has(id)) {
      map.set(id, {
        id,
        name: g.subject?.name || 'Mata Pelajaran',
        teachers: new Set(),
        sum: 0,
        count: 0,
        pass: 0,
      })
    }
    const e = map.get(id)
    e.sum += score
    e.count += 1
    if (score >= KKM) e.pass += 1
    if (g.teacher?.name) e.teachers.add(g.teacher.name)
  }
  return [...map.values()].map((e) => {
    const passRate = (e.pass / e.count) * 100
    const status = passRate >= 90 ? 'optimal' : 'attention'
    return {
      id: e.id,
      name: e.name,
      coordinator: [...e.teachers].join(', ') || '-',
      count: e.count,
      avg: e.sum / e.count,
      passRate,
      belowKkm: 100 - passRate,
      status,
      statusLabel: status === 'optimal' ? 'Optimal' : 'Perlu Remedial',
    }
  })
})

const filteredSubjects = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return subjectRows.value.filter((item) => {
    const matchStatus = activeFilter.value === 'all' || item.status === activeFilter.value
    const matchText = !q || `${item.name} ${item.coordinator}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

async function fetchGrades() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 100 }
    if (semesterFilter.value) params.semester = semesterFilter.value
    if (typeFilter.value) params.type = typeFilter.value
    const res = await getPrincipalGrades(params)
    grades.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat data capaian nilai.'
  } finally {
    loading.value = false
  }
}

function fmtPct(v) {
  return `${Number(v).toFixed(1).replace('.', ',')}%`
}

function fmtScore(v) {
  return Number(v).toFixed(1).replace('.', ',')
}

function printPage() {
  window.print()
}

onMounted(fetchGrades)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Ringkasan Capaian Nilai Akademik</h1>
        <p class="text-xs text-slate-500">Evaluasi ketuntasan KKM ({{ KKM }}) &amp; distribusi nilai dari server</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 print:hidden">
        <select v-model="semesterFilter" @change="fetchGrades" class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-3">
          <option value="">Semua Semester</option>
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>
        <select v-model="typeFilter" @change="fetchGrades" class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-3">
          <option value="">Semua Jenis</option>
          <option value="tugas">Tugas</option>
          <option value="uts">UTS</option>
          <option value="uas">UAS</option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="printPage"
        >
          Cetak Analisis
        </button>
      </div>
    </header>

    <div v-if="loading" class="p-12 bg-white border border-slate-200 rounded-xl text-center text-sm text-slate-500">
      Memuat capaian nilai akademik...
    </div>

    <div v-else-if="error" class="p-6 bg-white border border-red-200 rounded-xl flex flex-wrap items-center justify-between gap-3">
      <p class="text-sm text-red-700">{{ error }}</p>
      <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchGrades">
        Coba Lagi
      </button>
    </div>

    <template v-else>
      <section aria-label="Ringkasan KPI Capaian Nilai" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Rata-rata Nilai Sekolah</span>
          <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ schoolAvg !== null ? fmtScore(schoolAvg) : '-' }}</span>
          <span class="text-xs text-slate-500">Dari {{ validScores.length }} input nilai</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Ketuntasan KKM (≥ {{ KKM }})</span>
          <span class="text-3xl font-bold text-green-700 tabular-nums">{{ fmtPct(kkmStats.passPct) }}</span>
          <span class="text-xs text-slate-500">{{ kkmStats.passCount }} nilai tuntas</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Predikat A (≥ 90)</span>
          <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ fmtPct(kkmStats.gradeAPct) }}</span>
          <span class="text-xs text-blue-800">{{ kkmStats.gradeACount }} nilai A</span>
        </article>
        <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-500">Perlu Remedial (&lt; {{ KKM }})</span>
          <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ fmtPct(kkmStats.failPct) }}</span>
          <span class="text-xs text-amber-800">{{ kkmStats.failCount }} nilai di bawah KKM</span>
        </article>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <article class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold text-base text-slate-900">Rata-rata Capaian per Tingkat</h2>
            <span class="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 font-mono text-xs">KKM {{ KKM }}</span>
          </div>
          <div v-if="levelStats.length > 0" class="flex flex-col gap-3.5">
            <div v-for="l in levelStats" :key="l.grade" class="flex flex-col gap-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-medium text-slate-900">Kelas {{ l.grade }}</span>
                <span class="font-mono font-semibold tabular-nums" :class="l.avg >= 85 ? 'text-green-700' : 'text-blue-600'">
                  {{ fmtScore(l.avg) }}
                </span>
              </div>
              <div class="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div class="h-full rounded-full" :class="l.avg >= 85 ? 'bg-green-700' : 'bg-blue-600'" :style="{ width: `${Math.min(100, l.avg)}%` }" />
              </div>
            </div>
          </div>
          <p v-else class="text-sm text-slate-500">Belum ada data nilai per tingkat.</p>
        </article>

        <article class="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold text-base text-slate-900">Rombel Capaian Tertinggi</h2>
            <span class="px-2 py-0.5 rounded-full bg-green-100 text-green-800 text-xs font-medium">Top 3</span>
          </div>
          <div v-if="topClasses.length > 0" class="divide-y divide-slate-200">
            <div v-for="(cls, idx) in topClasses" :key="cls.name" class="py-2.5 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-slate-900">{{ idx + 1 }}. {{ cls.name }}</p>
                <p class="text-xs text-slate-500">Ketuntasan KKM {{ fmtPct(cls.passRate) }}</p>
              </div>
              <span class="font-mono text-xs font-semibold tabular-nums" :class="idx === 0 ? 'text-green-700' : 'text-blue-600'">
                {{ fmtScore(cls.avg) }}
              </span>
            </div>
          </div>
          <p v-else class="text-sm text-slate-500">Belum ada data rombel.</p>
        </article>
      </section>

      <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="tab in [
              { key: 'all', label: `Semua Mapel (${subjectRows.length})` },
              { key: 'optimal', label: 'Optimal ≥ 90%' },
              { key: 'attention', label: 'Perlu Remedial' },
            ]"
            :key="tab.key"
            type="button"
            class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
            :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            @click="activeFilter = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari mata pelajaran atau guru..."
          class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
        />
      </section>

      <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div v-if="filteredSubjects.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
                <th class="px-4 py-3">Mata Pelajaran</th>
                <th class="px-4 py-3">Guru Pengampu</th>
                <th class="px-4 py-3 text-center">Jumlah Nilai</th>
                <th class="px-4 py-3 text-center">Rata-rata</th>
                <th class="px-4 py-3 text-center">Ketuntasan KKM</th>
                <th class="px-4 py-3 text-center">Di Bawah KKM</th>
                <th class="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-sm">
              <tr v-for="item in filteredSubjects" :key="item.id" class="hover:bg-slate-50">
                <td class="px-4 py-3.5 font-medium text-slate-900">{{ item.name }}</td>
                <td class="px-4 py-3.5 text-slate-500">{{ item.coordinator }}</td>
                <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ item.count }}</td>
                <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums font-semibold">{{ fmtScore(item.avg) }}</td>
                <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ fmtPct(item.passRate) }}</td>
                <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="item.status === 'attention' ? 'text-amber-700 font-semibold' : 'text-slate-700'">
                  {{ fmtPct(item.belowKkm) }}
                </td>
                <td class="px-4 py-3.5">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                    :class="item.status === 'optimal' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'"
                  >
                    {{ item.statusLabel }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-12 text-center text-sm text-slate-500">
          Belum ada data nilai untuk filter ini.
        </div>
      </article>
    </template>
  </div>
</template>
