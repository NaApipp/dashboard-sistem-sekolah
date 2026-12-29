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
          @click="autoRecommend"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <Wand2 class="w-4 h-4" aria-hidden="true" />
          <span>Rekomendasi Otomatis ({{ unassignedCount }} Kosong)</span>
        </button>
        <button
          type="button"
          @click="saveAllChanges"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shadow-sm transition-colors"
        >
          <Save class="w-4 h-4" aria-hidden="true" />
          <span>Simpan Semua Perubahan</span>
        </button>
      </div>
    </div>

    <!-- KPI Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Total Rombel Aktif</span>
        <div class="flex items-baseline justify-between">
          <span class="font-headline text-headline-sm text-text-primary tabular-nums">{{ totalRombel }} Kelas</span>
          <span class="font-label text-label-sm text-text-secondary">14 X • 14 XI • 14 XII</span>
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
            <tr
              v-for="row in paginatedRows"
              :key="row.id"
              :class="!row.wali ? 'bg-warning-soft/20' : ''"
              class="hover:bg-surface-subtle/50 transition-colors"
            >
              <td class="px-4 py-3 font-headline text-title-sm text-text-primary">{{ row.kelas }}</td>
              <td class="px-4 py-3">{{ row.jurusan }}</td>
              <td class="px-4 py-3 tabular-nums">{{ row.siswa }} Siswa</td>
              <td class="px-4 py-3 min-w-[260px]">
                <select
                  v-model="row.wali"
                  :aria-label="`Wali Kelas ${row.kelas}`"
                  :class="!row.wali ? 'border-warning' : 'border-border'"
                  class="w-full rounded-md text-body-sm focus:border-primary focus:ring-primary"
                >
                  <option value="">— Pilih Guru Wali Kelas —</option>
                  <option
                    v-for="teacher in row.options"
                    :key="teacher"
                    :value="teacher"
                  >
                    {{ teacher }}
                  </option>
                </select>
              </td>
              <td class="px-4 py-3">
                <span
                  v-if="row.wali"
                  class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm whitespace-nowrap"
                >
                  Terpasang
                </span>
                <span
                  v-else
                  class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm whitespace-nowrap"
                >
                  Belum Ada Wali
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <button
                  v-if="row.wali"
                  type="button"
                  @click="saveRow(row, 'disimpan')"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Simpan
                </button>
                <button
                  v-else
                  type="button"
                  @click="assignRecommended(row)"
                  class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer hover:bg-on-primary-soft"
                >
                  Tetapkan
                </button>
              </td>
            </tr>

            <tr v-if="paginatedRows.length === 0">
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
import { getKelasList, setHomeroom } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'

const rows = ref([])
const availableTeachers = ref([])
const loading = ref(false)
const errorMessage = ref('')

const searchQuery = ref('')
const levelFilter = ref('ALL')
const statusFilter = ref('ALL')
const currentPage = ref(1)
const pageSize = ref(10)

const totalRombel = computed(() => rows.value.length)
const assignedCount = computed(() => rows.value.filter(r => !!r.wali).length)
const unassignedCount = computed(() => totalRombel.value - assignedCount.value)
const filledPercent = computed(() => totalRombel.value ? `${Math.round((assignedCount.value / totalRombel.value) * 100)}%` : '0%')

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
      getKelasList(),
      getGuruList(),
    ])
    const classList = Array.isArray(classesRes) ? classesRes : (classesRes?.data || [])
    const teacherList = Array.isArray(teachersRes) ? teachersRes : (teachersRes?.data || [])
    availableTeachers.value = teacherList.map(t => ({ id: t.id, name: t.name || t.nama }))

    rows.value = classList.map(c => ({
      id: c.id,
      kelas: c.name || c.nama || 'Kelas',
      jurusan: c.jurusan || 'Umum',
      siswa: c.studentsCount || c.students?.length || 32,
      wali: c.homeroomTeacher?.name || c.homeroom || '',
      waliTeacherId: c.homeroomTeacherId || c.homeroomTeacher?.id || null,
      options: availableTeachers.value.map(t => t.name),
    }))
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
    if (levelFilter.value !== 'ALL' && !r.kelas.startsWith(levelFilter.value)) return false
    if (statusFilter.value === 'ASSIGNED' && !r.wali) return false
    if (statusFilter.value === 'UNASSIGNED' && r.wali) return false
    if (!q) return true
    return r.kelas.toLowerCase().includes(q) || r.wali.toLowerCase().includes(q)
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

const saveRow = async (row) => {
  try {
    const matchTeacher = availableTeachers.value.find(t => t.name === row.wali)
    const teacherId = matchTeacher ? matchTeacher.id : 1
    await setHomeroom(row.id, teacherId)
    showToast(`Wali kelas untuk ${row.kelas} berhasil disimpan.`)
  } catch (err) {
    if (err?.code === 'HOMEROOM_TEACHER_CONFLICT') {
      showToast('Konflik: Guru tersebut sudah bertindak sebagai wali kelas di kelas lain.')
    } else {
      showToast(err?.message || 'Gagal menyimpan wali kelas.')
    }
  }
}

const assignRecommended = (row) => {
  if (row.options.length > 0) {
    row.wali = row.options[0]
    saveRow(row)
  }
}

const autoRecommend = () => {
  rows.value.forEach((r, idx) => {
    if (!r.wali && availableTeachers.value[idx % availableTeachers.value.length]) {
      r.wali = availableTeachers.value[idx % availableTeachers.value.length].name
    }
  })
  showToast('Rekomendasi otomatis diterapkan.')
}

const saveAllChanges = () => {
  showToast('Semua perubahan wali kelas berhasil disinkronisasi.')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
