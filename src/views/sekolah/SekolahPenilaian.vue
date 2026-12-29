<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Monitoring Input Nilai Guru</h1>
        <p class="font-body text-body-md text-text-secondary">Ringkasan data nilai yang telah diinput guru mata pelajaran (read-only dari API).</p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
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

    <!-- 3 KPI Cards -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Total Data Nilai</span>
        <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ gradeList.length }}</span>
        <span class="font-body text-body-sm text-text-secondary">{{ groupedRows.length }} kombinasi mapel & rombel</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Rata-rata Keseluruhan</span>
        <span class="font-headline text-headline-lg text-success tabular-nums">{{ overallAverageLabel }}</span>
        <span class="font-body text-body-sm text-success font-medium">Dari seluruh nilai tercatat</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-5 shadow-sm flex flex-col gap-1.5">
        <span class="font-label text-label-sm text-text-secondary">Total Mata Pelajaran</span>
        <span class="font-headline text-headline-lg text-warning tabular-nums">{{ mapelList.length }}</span>
        <span class="font-body text-body-sm text-text-secondary">{{ recordedSubjectCount }} mapel sudah memiliki nilai</span>
      </article>
    </section>

    <!-- Filters & Table -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-5 py-4 border-b border-border grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari mapel, guru, atau rombel..."
          class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
        >
        <select v-model="selectedClassId" aria-label="Filter Kelas" class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary">
          <option value="">Semua Kelas</option>
          <option v-for="k in kelasList" :key="k.id" :value="k.id">{{ k.name }}</option>
        </select>
        <select v-model="selectedSubjectId" aria-label="Filter Mapel" class="px-3 py-2 rounded-md border border-border bg-background font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary">
          <option value="">Semua Mata Pelajaran</option>
          <option v-for="m in mapelList" :key="m.id" :value="m.id">{{ m.name }}</option>
        </select>
      </div>

      <div v-if="loading" class="p-12 text-center text-text-secondary">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-3"></div>
        <p class="text-body-sm">Memuat data penilaian...</p>
      </div>
      <div v-else-if="error" class="p-8 text-center space-y-3">
        <p class="text-body-sm text-error">{{ error }}</p>
        <button @click="loadData" type="button" class="px-4 py-2 bg-primary text-on-primary rounded-md font-label text-label-sm cursor-pointer">Coba Lagi</button>
      </div>
      <div v-else-if="filteredRows.length === 0" class="p-12 text-center text-text-secondary space-y-2">
        <BookOpen class="w-10 h-10 text-text-muted mx-auto" />
        <p class="font-headline text-title-md text-text-primary">Belum ada data nilai</p>
        <p class="text-body-sm">Data akan muncul setelah guru mata pelajaran menginput nilai siswa.</p>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="px-5 py-3">Mata Pelajaran</th>
              <th class="px-5 py-3">Guru Pengampu</th>
              <th class="px-5 py-3">Rombel</th>
              <th class="px-5 py-3 tabular-nums">Jumlah Input</th>
              <th class="px-5 py-3 tabular-nums">Rata-rata</th>
              <th class="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="row in filteredRows" :key="row.key" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-5 py-3 font-medium text-text-primary">{{ row.subjectName }}</td>
              <td class="px-5 py-3 text-text-secondary">{{ row.teacherName }}</td>
              <td class="px-5 py-3 text-text-primary">{{ row.className }}</td>
              <td class="px-5 py-3 tabular-nums">{{ row.count }}</td>
              <td class="px-5 py-3 tabular-nums font-medium">{{ row.avgLabel }}</td>
              <td class="px-5 py-3">
                <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                  Tercatat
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
import { getGrades } from '../../services/api/grade'
import { getMapelList } from '../../services/api/mapel'
import { getKelasList } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'
import { BookOpen, RefreshCw } from 'lucide-vue-next'

const loading = ref(true)
const error = ref('')
const searchQuery = ref('')
const selectedClassId = ref('')
const selectedSubjectId = ref('')

const gradeList = ref([])
const mapelList = ref([])
const kelasList = ref([])
const maps = ref({ subject: {}, kelas: {}, guru: {} })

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
    const [grRes, mRes, kRes, gRes] = await Promise.all([
      getGrades({ limit: 100 }),
      getMapelList({ limit: 100 }),
      getKelasList({ limit: 100 }),
      getGuruList({ limit: 100 })
    ])

    const subjectMap = {}
    mapelList.value = extractItems(mRes).map(m => {
      const id = m.id || m._id
      const name = m.name || m.nama || '-'
      subjectMap[id] = name
      return { id, name }
    })

    const kelasMap = {}
    kelasList.value = extractItems(kRes).map(k => {
      const id = k.id || k._id
      const name = k.name || k.kelas || '-'
      kelasMap[id] = name
      return { id, name }
    })

    const guruMap = {}
    for (const g of extractItems(gRes)) {
      guruMap[g.id || g._id] = g.name || g.nama || '-'
    }

    maps.value = { subject: subjectMap, kelas: kelasMap, guru: guruMap }
    gradeList.value = extractItems(grRes)
  } catch (err) {
    error.value = err.message || 'Gagal memuat data penilaian dari server.'
  } finally {
    loading.value = false
  }
}

const overallAverageLabel = computed(() => {
  const nums = gradeList.value
    .map(g => Number(g.score ?? g.value ?? g.nilai))
    .filter(n => !Number.isNaN(n) && Number.isFinite(n))
  if (nums.length === 0) return '—'
  const avg = nums.reduce((a, b) => a + b, 0) / nums.length
  return avg.toFixed(1).replace('.', ',')
})

const groupedRows = computed(() => {
  const groups = new Map()
  for (const g of gradeList.value) {
    const subjectId = g.subjectId || g.subject?.id || g.subject?._id || ''
    const classId = g.classId || g.class?.id || g.class?._id || ''
    const teacherId = g.teacherId || g.teacher?.id || g.teacher?._id || ''
    const key = `${subjectId}::${classId}::${teacherId}`
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        subjectId,
        classId,
        subjectName: g.subject?.name || maps.value.subject[subjectId] || 'Mata Pelajaran',
        className: g.class?.name || maps.value.kelas[classId] || '—',
        teacherName: g.teacher?.name || maps.value.guru[teacherId] || '—',
        scores: []
      })
    }
    const val = Number(g.score ?? g.value ?? g.nilai)
    if (!Number.isNaN(val) && Number.isFinite(val)) {
      groups.get(key).scores.push(val)
    }
  }

  return Array.from(groups.values()).map(item => ({
    ...item,
    count: item.scores.length,
    avgLabel: item.scores.length > 0
      ? (item.scores.reduce((a, b) => a + b, 0) / item.scores.length).toFixed(1).replace('.', ',')
      : '—'
  }))
})

const recordedSubjectCount = computed(() => new Set(groupedRows.value.map(r => r.subjectId).filter(Boolean)).size)

const filteredRows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return groupedRows.value.filter(r => {
    const matchSearch = !q ||
      r.subjectName.toLowerCase().includes(q) ||
      r.teacherName.toLowerCase().includes(q) ||
      r.className.toLowerCase().includes(q)
    const matchClass = !selectedClassId.value || r.classId === selectedClassId.value
    const matchSubject = !selectedSubjectId.value || r.subjectId === selectedSubjectId.value
    return matchSearch && matchClass && matchSubject
  })
})

onMounted(loadData)
</script>
