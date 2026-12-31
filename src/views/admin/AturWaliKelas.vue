<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Pengaturan Wali Kelas</h1>
        <p class="font-body text-body-md text-text-secondary">
          Tetapkan dan kelola guru wali kelas untuk {{ totalRombel }} rombongan belajar aktif pada Tahun Ajaran 2026/2027.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          :disabled="savingAll || unassignedCount === 0"
          @click="autoRecommend"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary disabled:opacity-50 cursor-pointer transition-colors"
        >
          <Wand2 class="w-4 h-4" aria-hidden="true" />
          <span>Rekomendasi Otomatis ({{ unassignedCount }} Kosong)</span>
        </button>
        <button
          type="button"
          :disabled="savingAll || dirtyRowsCount === 0"
          @click="saveAllChanges"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md disabled:opacity-50 cursor-pointer shadow-sm transition-colors"
        >
          <Save class="w-4 h-4" aria-hidden="true" />
          <span>{{ savingAll ? 'Menyimpan...' : `Simpan Semua Perubahan${dirtyRowsCount ? ` (${dirtyRowsCount})` : ''}` }}</span>
        </button>
      </div>
    </div>

    <!-- KPI Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Total Rombel Aktif</span>
        <div class="flex items-baseline justify-between">
          <span class="font-headline text-headline-sm text-text-primary tabular-nums">{{ totalRombel }} Kelas</span>
          <span class="font-label text-label-sm text-text-secondary tabular-nums">
            {{ levelCounts.X }} X • {{ levelCounts.XI }} XI • {{ levelCounts.XII }} XII
          </span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Sudah Memiliki Wali Kelas</span>
        <div class="flex items-baseline justify-between">
          <span class="font-headline text-headline-sm text-success tabular-nums">{{ assignedCount }} Kelas</span>
          <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm tabular-nums">
            {{ filledPercent }} Terisi
          </span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Belum Ada Wali Kelas</span>
        <div class="flex items-baseline justify-between">
          <span class="font-headline text-headline-sm text-warning tabular-nums">{{ unassignedCount }} Kelas</span>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
            Perlu Penugasan
          </span>
        </div>
      </article>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/40 bg-error-soft text-on-error-soft font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Filter Bar -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
      <div class="relative">
        <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
        <input
          v-model.trim="searchQuery"
          type="text"
          placeholder="Cari kelas atau nama wali kelas..."
          class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
        >
      </div>
      <select v-model="levelFilter" aria-label="Filter Tingkat" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Tingkat</option>
        <option value="X">Kelas X</option>
        <option value="XI">Kelas XI</option>
        <option value="XII">Kelas XII</option>
      </select>
      <select v-model="statusFilter" aria-label="Filter Status Penugasan" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Status Penugasan</option>
        <option value="ASSIGNED">Sudah Ada Wali</option>
        <option value="UNASSIGNED">Belum Ada Wali ({{ unassignedCount }})</option>
      </select>
    </div>

    <!-- Wali Kelas Assignment Table -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas / Rombel</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Jurusan</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Siswa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Pilih / Ubah Wali Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="loading">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Memuat data penugasan wali kelas...
              </td>
            </tr>
            <tr
              v-else
              v-for="row in paginatedRows"
              :key="row.id"
              :class="!row.waliTeacherId ? 'bg-warning-soft/20' : ''"
              class="hover:bg-surface-subtle/50 transition-colors"
            >
              <td class="px-4 py-3 font-headline text-title-sm text-text-primary">{{ row.kelas }}</td>
              <td class="px-4 py-3">{{ row.jurusan }}</td>
              <td class="px-4 py-3 tabular-nums">{{ row.siswa }} Siswa</td>
              <td class="px-4 py-3 min-w-[260px]">
                <select
                  v-model="row.waliTeacherId"
                  :aria-label="`Wali Kelas ${row.kelas}`"
                  :class="!row.waliTeacherId ? 'border-warning' : 'border-border'"
                  class="w-full rounded-md text-body-sm focus:border-primary focus:ring-primary"
                >
                  <option value="">— Pilih Guru Wali Kelas —</option>
                  <option
                    v-for="teacher in availableTeachers"
                    :key="teacher.id"
                    :value="teacher.id"
                    :disabled="isTeacherAssignedElsewhere(teacher.id, row.id)"
                  >
                    {{ teacher.name }}{{ isTeacherAssignedElsewhere(teacher.id, row.id) ? ' (Sudah jadi wali kelas lain)' : '' }}
                  </option>
                </select>
              </td>
              <td class="px-4 py-3">
                <span
                  v-if="row.waliTeacherId"
                  class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm whitespace-nowrap"
                >
                  {{ isRowDirty(row) ? 'Belum Disimpan' : 'Terpasang' }}
                </span>
                <span
                  v-else
                  class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm whitespace-nowrap"
                >
                  Belum Ada Wali
                </span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  v-if="row.waliTeacherId"
                  type="button"
                  :disabled="savingRowId === row.id"
                  @click="saveRow(row)"
                  class="font-label text-label-sm text-primary hover:underline disabled:opacity-50 cursor-pointer"
                >
                  {{ savingRowId === row.id ? 'Menyimpan...' : 'Simpan' }}
                </button>
                <button
                  v-else
                  type="button"
                  :disabled="savingRowId === row.id || availableTeachers.length === 0"
                  @click="assignRecommended(row)"
                  class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm disabled:opacity-50 cursor-pointer hover:bg-on-primary-soft"
                >
                  Tetapkan
                </button>
              </td>
            </tr>

            <tr v-if="!loading && paginatedRows.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada rombongan belajar yang sesuai dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span class="font-body text-body-sm text-text-secondary">
          Menampilkan {{ filteredRows.length }} dari {{ totalRombel }} rombongan belajar
        </span>
        <div class="flex items-center gap-1">
          <button
            type="button"
            :disabled="currentPage <= 1"
            @click="currentPage--"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary disabled:opacity-40 cursor-pointer"
          >
            Sebelumnya
          </button>
          <button
            v-for="page in totalPages"
            :key="page"
            type="button"
            @click="currentPage = page"
            :class="currentPage === page ? 'bg-primary text-on-primary' : 'border border-border text-text-primary'"
            class="px-3 py-1 rounded-md text-label-sm cursor-pointer"
          >
            {{ page }}
          </button>
          <button
            type="button"
            :disabled="currentPage >= totalPages"
            @click="currentPage++"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary disabled:opacity-40 cursor-pointer"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </article>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { Wand2, Save, Search, CheckCircle2 } from 'lucide-vue-next'
import { getKelasList, getClassStudents, setHomeroom } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'

const rows = ref([])
const availableTeachers = ref([])
const loading = ref(false)
const savingRowId = ref(null)
const savingAll = ref(false)
const errorMessage = ref('')

const searchQuery = ref('')
const levelFilter = ref('ALL')
const statusFilter = ref('ALL')
const currentPage = ref(1)
const pageSize = ref(10)

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const normalizeLevel = (item) => {
  const g = String(item?.grade || '').trim().toUpperCase()
  if (g === '10' || g === 'X') return 'X'
  if (g === '11' || g === 'XI') return 'XI'
  if (g === '12' || g === 'XII') return 'XII'
  const name = String(item?.name || item?.nama || '').trim().toUpperCase()
  if (name.startsWith('XII') || name.startsWith('12')) return 'XII'
  if (name.startsWith('XI') || name.startsWith('11')) return 'XI'
  if (name.startsWith('X') || name.startsWith('10')) return 'X'
  return ''
}

const totalRombel = computed(() => rows.value.length)
const assignedCount = computed(() => rows.value.filter(r => Boolean(r.waliTeacherId)).length)
const unassignedCount = computed(() => totalRombel.value - assignedCount.value)
const filledPercent = computed(() =>
  totalRombel.value ? `${Math.round((assignedCount.value / totalRombel.value) * 100)}%` : '0%'
)

const levelCounts = computed(() => {
  const counts = { X: 0, XI: 0, XII: 0 }
  for (const r of rows.value) {
    if (r.level && counts[r.level] !== undefined) counts[r.level] += 1
  }
  return counts
})

const isRowDirty = (row) => String(row.waliTeacherId || '') !== String(row.savedTeacherId || '')
const dirtyRowsCount = computed(() => rows.value.filter(isRowDirty).length)

const teacherNameById = computed(() => {
  const map = new Map()
  for (const t of availableTeachers.value) {
    map.set(String(t.id), t.name)
  }
  return map
})

const isTeacherAssignedElsewhere = (teacherId, currentRowId) => {
  const tid = String(teacherId || '')
  if (!tid) return false
  return rows.value.some(
    r => String(r.id) !== String(currentRowId) && String(r.waliTeacherId || '') === tid
  )
}

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const loadData = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [classesRes, teachersRes] = await Promise.all([
      getKelasList({ limit: 100 }),
      getGuruList({ limit: 100 }),
    ])

    const classList = extractList(classesRes)
    const teacherList = extractList(teachersRes)

    const teachers = teacherList
      .map(t => ({
        id: String(t.id ?? t._id ?? t.teacherId ?? ''),
        name: t.name || t.nama || t.fullName || 'Guru',
      }))
      .filter(t => t.id)

    availableTeachers.value = teachers
    const tMap = new Map(teachers.map(t => [t.id, t.name]))

    rows.value = classList.map(c => {
      const nested = c.homeroomTeacher || c.homeroom_teacher || c.waliKelas || null
      const rawTeacherId = String(
        c.homeroomTeacherId ??
        c.homeroom_teacher_id ??
        c.homeroomId ??
        nested?.id ??
        nested?._id ??
        ''
      )
      const matchedId = rawTeacherId && tMap.has(rawTeacherId) ? rawTeacherId : rawTeacherId
      const waliName =
        (matchedId && tMap.get(matchedId)) ||
        nested?.name ||
        nested?.nama ||
        (typeof c.homeroom === 'string' ? c.homeroom : '') ||
        ''

      return {
        id: String(c.id ?? c._id ?? ''),
        kelas: c.name || c.nama || 'Kelas',
        level: normalizeLevel(c),
        jurusan: c.jurusan || c.major || 'Umum',
        siswa: Number(c.studentsCount ?? c.students_count ?? c.students?.length ?? 0),
        wali: waliName,
        waliTeacherId: matchedId,
        savedTeacherId: matchedId,
      }
    })

    // Ambil jumlah siswa aktual per kelas dari GET /classes/:id/students
    await Promise.allSettled(
      rows.value.map(async (row) => {
        if (!row.id) return
        const stuRes = await getClassStudents(row.id, { page: 1, limit: 100 })
        const stuList = extractList(stuRes)
        const total = Number(stuRes?.meta?.total ?? stuRes?.total ?? stuList.length)
        row.siswa = total
      })
    )
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data penugasan wali kelas.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})

const filteredRows = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return rows.value.filter(r => {
    if (levelFilter.value !== 'ALL' && r.level !== levelFilter.value) return false
    const hasWali = Boolean(r.waliTeacherId)
    if (statusFilter.value === 'ASSIGNED' && !hasWali) return false
    if (statusFilter.value === 'UNASSIGNED' && hasWali) return false
    if (!q) return true
    const waliLabel = teacherNameById.value.get(String(r.waliTeacherId)) || r.wali || ''
    return r.kelas.toLowerCase().includes(q) || waliLabel.toLowerCase().includes(q)
  })
})

const totalPages = computed(() => Math.ceil(filteredRows.value.length / pageSize.value) || 1)
const paginatedRows = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredRows.value.slice(start, start + pageSize.value)
})

watch([searchQuery, levelFilter, statusFilter], () => {
  currentPage.value = 1
})

const saveRow = async (row, { silent = false } = {}) => {
  if (!row?.waliTeacherId) return false
  savingRowId.value = row.id
  try {
    await setHomeroom(row.id, row.waliTeacherId)
    row.savedTeacherId = String(row.waliTeacherId)
    row.wali = teacherNameById.value.get(String(row.waliTeacherId)) || row.wali
    if (!silent) {
      showToast(`Wali kelas untuk ${row.kelas} berhasil disimpan.`)
    }
    return true
  } catch (err) {
    const msg = err?.message || ''
    if (err?.code === 'HOMEROOM_TEACHER_CONFLICT' || msg.includes('HOMEROOM_TEACHER_CONFLICT')) {
      if (!silent) showToast('Konflik: Guru tersebut sudah bertindak sebagai wali kelas di kelas lain.')
    } else if (!silent) {
      showToast(msg || 'Gagal menyimpan wali kelas.')
    }
    return false
  } finally {
    savingRowId.value = null
  }
}

const assignRecommended = async (row) => {
  const freeTeacher = availableTeachers.value.find(
    t => !isTeacherAssignedElsewhere(t.id, row.id)
  )
  if (!freeTeacher) {
    showToast('Semua guru sudah ditugaskan sebagai wali kelas.')
    return
  }
  row.waliTeacherId = freeTeacher.id
  await saveRow(row)
}

const autoRecommend = () => {
  const usedIds = new Set(
    rows.value.map(r => String(r.waliTeacherId || '')).filter(Boolean)
  )
  let assigned = 0
  for (const r of rows.value) {
    if (r.waliTeacherId) continue
    const freeTeacher = availableTeachers.value.find(t => !usedIds.has(String(t.id)))
    if (!freeTeacher) break
    r.waliTeacherId = freeTeacher.id
    usedIds.add(String(freeTeacher.id))
    assigned += 1
  }
  showToast(
    assigned > 0
      ? `Rekomendasi diterapkan ke ${assigned} rombel (klik Simpan Semua Perubahan).`
      : 'Tidak ada guru kosong yang tersedia untuk rekomendasi.'
  )
}

const saveAllChanges = async () => {
  const targets = rows.value.filter(r => isRowDirty(r) && r.waliTeacherId)
  if (targets.length === 0) return

  savingAll.value = true
  let successCount = 0
  let failCount = 0
  try {
    for (const row of targets) {
      const ok = await saveRow(row, { silent: true })
      if (ok) successCount += 1
      else failCount += 1
    }
    if (failCount === 0) {
      showToast(`Semua perubahan (${successCount} rombel) berhasil disimpan.`)
    } else {
      showToast(`${successCount} tersimpan, ${failCount} gagal/bentrok.`)
    }
  } finally {
    savingAll.value = false
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>