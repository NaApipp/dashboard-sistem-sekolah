<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Manajemen Kelas &amp; Rombel</h1>
        <p class="font-body text-body-md text-text-secondary">
          {{ classes.length }} rombongan belajar termuat • Kelola wali kelas dan pendaftaran anggota siswa (enrollment).
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          @click="openCreateModal"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer transition-colors"
        >
          <Plus aria-hidden="true" class="w-4 h-4" />
          <span>Tambah Kelas</span>
        </button>
      </div>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/40 bg-error-soft text-on-error-soft font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Search & Filter Bar -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="relative flex-1 min-w-[220px] max-w-md">
          <Search
            class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            v-model.trim="classSearch"
            type="text"
            placeholder="Cari nama kelas, ruang, atau wali kelas..."
            class="w-full pl-9 pr-3 py-1.5 rounded-md border border-border bg-surface text-body-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            @click="gradeFilter = 'all'"
            :class="gradeFilter === 'all' ? 'bg-secondary text-on-secondary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
            class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
          >
            Semua Kelas
          </button>
          <button
            v-for="lvl in ['X', 'XI', 'XII']"
            :key="lvl"
            type="button"
            @click="gradeFilter = lvl"
            :class="gradeFilter === lvl ? 'bg-secondary text-on-secondary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
            class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
          >
            Kelas {{ lvl }}
          </button>
          <button
            v-if="hasActiveClassFilter"
            type="button"
            @click="resetClassFilters"
            class="px-2.5 py-1.5 rounded-md font-label text-label-sm text-error hover:bg-error/10 cursor-pointer transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-border/60">
        <span class="font-body text-body-xs text-text-secondary">
          Menampilkan <strong class="text-text-primary tabular-nums">{{ filteredClasses.length }}</strong> dari <strong class="text-text-primary tabular-nums">{{ classes.length }}</strong> rombel
        </span>
      </div>
    </section>

    <!-- Class Table + Detail Split -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <article class="lg:col-span-7 bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kapasitas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-if="loading">
                <td colspan="4" class="px-4 py-6 text-center text-text-secondary">Memuat daftar kelas...</td>
              </tr>
              <tr
                v-else
                v-for="item in filteredClasses"
                :key="item.id"
                @click="selectClassItem(item)"
                :class="selectedClass?.id === item.id ? 'bg-primary-soft/30' : 'hover:bg-surface-subtle/50'"
                class="cursor-pointer transition-colors"
              >
                <td class="px-4 py-3 font-medium text-text-primary">{{ item.name }}</td>
                <td class="px-4 py-3">{{ item.homeroom }}</td>
                <td class="px-4 py-3 tabular-nums">{{ item.studentsCount }} / {{ item.capacity }}</td>
                <td class="px-4 py-3 text-right">
                  <button
                    type="button"
                    @click.stop="openEditModal(item)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr v-if="!loading && filteredClasses.length === 0">
                <td colspan="4" class="px-4 py-8 text-center text-text-secondary">
                  Tidak ada kelas yang cocok dengan pencarian atau filter.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Class Detail: Members & Teacher Assignments -->
      <article v-if="selectedClass" class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Detail: {{ selectedClass.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              {{ selectedClass.room }} • Wali: {{ selectedClass.homeroom }}
            </p>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
            {{ classStudents.length }} / {{ selectedClass.capacity }} Siswa
          </span>
        </div>

        <div class="flex flex-col gap-2">
          <h3 class="font-label text-label-md text-text-primary">Penugasan Guru Mata Pelajaran</h3>
          <ul class="divide-y divide-border font-body text-body-sm">
            <li
              v-for="assign in selectedClass.assignments"
              :key="assign.subject"
              class="py-2 flex justify-between gap-2"
            >
              <span>{{ assign.subject }}</span>
              <span class="font-medium text-text-primary text-right">{{ assign.teacher }}</span>
            </li>
          </ul>
        </div>

        <button
          type="button"
          @click="openMembersModal"
          class="w-full py-2.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer transition-colors"
        >
          Kelola Anggota Siswa ({{ classStudents.length }})
        </button>
      </article>
    </div>

    <!-- Modal Kelola Anggota Siswa / Enroll -->
    <div
      v-if="showMembersModal && selectedClass"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm overflow-y-auto"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-3xl w-full p-gutter-lg flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Anggota Kelas: {{ selectedClass.name }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Sisa kapasitas: {{ remainingCapacity }} siswa ({{ classStudents.length }} / {{ selectedClass.capacity }})
            </p>
          </div>
          <button type="button" @click="showMembersModal = false" aria-label="Tutup modal" class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <!-- Daftar Anggota Aktif -->
        <div class="border border-border rounded-xl p-3 bg-surface-subtle/50">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-label text-label-sm text-text-primary">
              Sudah Terdaftar di Kelas ({{ classStudents.length }})
            </h3>
            <span v-if="loadingMembers" class="text-xs text-text-secondary">Memuat...</span>
          </div>
          <div v-if="classStudents.length === 0" class="text-body-sm text-text-secondary py-2">
            Belum ada siswa terdaftar di rombel ini.
          </div>
          <div v-else class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
            <span
              v-for="m in classStudents"
              :key="m.id || m._id"
              class="px-2.5 py-1 rounded-full bg-surface border border-border text-xs text-text-primary"
            >
              {{ m.name || m.nama }} ({{ m.nisn || '-' }})
            </span>
          </div>
        </div>

        <!-- Pencarian & Pilih Siswa untuk Di-enroll -->
        <div class="flex flex-col gap-2">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <input
              v-model.trim="studentSearch"
              type="text"
              placeholder="Cari nama atau NISN siswa..."
              class="w-full sm:max-w-sm rounded-md border-border text-body-sm"
            >
            <div class="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
              <label class="inline-flex items-center gap-1.5 cursor-pointer">
                <input v-model="hideAssignedStudents" type="checkbox" class="rounded border-border text-primary">
                <span>Sembunyikan yang sudah berkelas</span>
              </label>
              <button type="button" @click="selectByCapacity" class="text-primary font-medium hover:underline cursor-pointer">
                Isi Sesuai Kapasitas ({{ remainingCapacity }})
              </button>
              <button type="button" @click="selectFilteredStudents" class="hover:underline cursor-pointer">
                Pilih Hasil Filter
              </button>
              <button type="button" @click="selectedStudentIds = []" class="hover:underline cursor-pointer">
                Reset ({{ selectedStudentIds.length }})
              </button>
            </div>
          </div>

          <div class="border border-border rounded-xl divide-y divide-border max-h-64 overflow-y-auto">
            <label
              v-for="s in filteredAllStudents"
              :key="s.id"
              :class="s.isAssignedElsewhere ? 'opacity-60 bg-surface-subtle/40' : 'hover:bg-surface-subtle/50'"
              class="flex items-center justify-between gap-3 px-3.5 py-2.5 text-body-sm cursor-pointer"
            >
              <div class="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  :value="s.id"
                  :disabled="s.isAssigned"
                  v-model="selectedStudentIds"
                  class="rounded border-border text-primary disabled:opacity-40"
                >
                <div>
                  <p class="font-medium text-text-primary">{{ s.name }}</p>
                  <p class="text-xs font-mono text-text-secondary">NISN: {{ s.nisn || '-' }}</p>
                </div>
              </div>
              <span
                v-if="enrolledIdSet.has(s.id)"
                class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft text-xs"
              >
                Kelas Ini
              </span>
              <span
                v-else-if="s.isAssignedElsewhere"
                class="px-2 py-0.5 rounded-full bg-surface-subtle text-text-secondary text-xs"
              >
                Sudah Berkelas
              </span>
            </label>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            @click="showMembersModal = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            :disabled="enrolling || selectedStudentIds.length === 0"
            @click="handleEnrollSelected"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md disabled:opacity-50 cursor-pointer"
          >
            {{ enrolling ? 'Menyimpan...' : `Enroll ${selectedStudentIds.length} Siswa` }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Add / Edit Class -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">
            {{ isEditing ? 'Edit Kelas' : 'Tambah Kelas' }}
          </h2>
          <button type="button" @click="showModal = false" aria-label="Tutup modal" class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Rombel / Kelas</label>
            <input v-model.trim="form.name" type="text" placeholder="Contoh: X IPA 1" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tingkat</label>
            <select v-model="form.grade" class="w-full rounded-md border-border text-body-sm">
              <option value="X">X (Fase E)</option>
              <option value="XI">XI (Fase F)</option>
              <option value="XII">XII (Fase F)</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tahun Ajaran</label>
            <select v-model="form.academicYearId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="ta in tahunAjaranList" :key="ta.id || ta._id" :value="ta.id || ta._id">
                {{ ta.year || ta.name }} {{ ta.activeSemester ? `(${ta.activeSemester})` : '' }}
              </option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Wali Kelas</label>
            <select v-model="form.homeroomTeacherId" class="w-full rounded-md border-border text-body-sm">
              <option value="">Pilih Wali Kelas (Opsional)</option>
              <option v-for="g in guruList" :key="g.id || g._id" :value="g.id || g._id">
                {{ g.name || g.nama }}
              </option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" @click="showModal = false" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="saveClass" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan</button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { Plus, Search, X, CheckCircle2 } from 'lucide-vue-next'
import { getKelasList, createKelas, updateKelas, setHomeroom, getClassStudents, enrollStudents } from '../../services/api/kelas'
import { getSiswaList } from '../../services/api/siswa'
import { getTahunAjaranList } from '../../services/api/tahunAjaran'
import { getGuruList } from '../../services/api/guru'

const classes = ref([])
const selectedClass = ref(null)
const classStudents = ref([])
const allStudents = ref([])
const assignedStudentIds = ref(new Set())
const loading = ref(false)
const loadingMembers = ref(false)
const enrolling = ref(false)
const errorMessage = ref('')
const tahunAjaranList = ref([])
const guruList = ref([])

const classSearch = ref('')
const gradeFilter = ref('all')

const showModal = ref(false)
const showMembersModal = ref(false)
const isEditing = ref(false)
const studentSearch = ref('')
const hideAssignedStudents = ref(true)
const selectedStudentIds = ref([])

const form = ref({
  id: null,
  name: '',
  grade: 'X',
  academicYearId: '',
  homeroomTeacherId: '',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3500)
}

function extractList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const normalizeGrade = (item) => {
  const g = String(item?.grade || '').trim().toUpperCase()
  if (g === '10' || g === 'X') return 'X'
  if (g === '11' || g === 'XI') return 'XI'
  if (g === '12' || g === 'XII') return 'XII'

  const name = String(item?.name || '').trim().toUpperCase()
  if (name.startsWith('XII') || name.startsWith('12')) return 'XII'
  if (name.startsWith('XI') || name.startsWith('11')) return 'XI'
  if (name.startsWith('X') || name.startsWith('10')) return 'X'
  return ''
}

const hasActiveClassFilter = computed(() => {
  return classSearch.value.length > 0 || gradeFilter.value !== 'all'
})

const resetClassFilters = () => {
  classSearch.value = ''
  gradeFilter.value = 'all'
}

const filteredClasses = computed(() => {
  const q = classSearch.value.toLowerCase()
  return classes.value.filter((item) => {
    const matchGrade =
      gradeFilter.value === 'all' || normalizeGrade(item) === gradeFilter.value
    const matchSearch =
      !q ||
      String(item.name || '').toLowerCase().includes(q) ||
      String(item.homeroom || '').toLowerCase().includes(q) ||
      String(item.room || '').toLowerCase().includes(q)
    return matchGrade && matchSearch
  })
})

const enrolledIdSet = computed(() => {
  return new Set(
    classStudents.value
      .map((m) => String(m?.id || m?._id || m?.studentId || ''))
      .filter(Boolean)
  )
})

const remainingCapacity = computed(() => {
  if (!selectedClass.value) return 0
  const cap = Number(selectedClass.value.capacity || 36)
  return Math.max(0, cap - classStudents.value.length)
})

const filteredAllStudents = computed(() => {
  const q = studentSearch.value.trim().toLowerCase()
  const mapped = allStudents.value
    .map((s) => {
      const id = String(s.id || s._id || '')
      const inCurrentClass = enrolledIdSet.value.has(id)
      const hasClassField = Boolean(s.classId || s.class_id || s.kelasId || s.className || s.class?.id)
      const inOtherClass = !inCurrentClass && (assignedStudentIds.value.has(id) || hasClassField)
      return {
        id,
        name: s.name || s.nama || 'Tanpa Nama',
        nisn: s.nisn || '',
        isAssigned: inCurrentClass || inOtherClass,
        isAssignedElsewhere: inOtherClass,
      }
    })
    .filter((s) => s.id)

  return mapped.filter((s) => {
    if (hideAssignedStudents.value && s.isAssigned) return false
    if (!q) return true
    return s.name.toLowerCase().includes(q) || String(s.nisn).toLowerCase().includes(q)
  })
})

const refreshAssignedStudentsIndex = async (classItems = classes.value) => {
  const nextSet = new Set()
  for (const cls of classItems) {
    try {
      const res = await getClassStudents(cls.id)
      const members = extractList(res)
      cls.studentsCount = members.length
      for (const m of members) {
        const mid = String(m?.id || m?._id || m?.studentId || '')
        if (mid) nextSet.add(mid)
      }
    } catch {
      // Abaikan error per kelas agar tidak memblokir indeks
    }
  }
  assignedStudentIds.value = nextSet
}

const loadClasses = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [res, taRes, gRes] = await Promise.allSettled([
      getKelasList({ limit: 100 }),
      getTahunAjaranList({ limit: 20 }),
      getGuruList({ limit: 100 }),
    ])

    if (taRes.status === 'fulfilled') {
      const taList = extractList(taRes.value)
      tahunAjaranList.value = taList
      if (taList.length > 0 && !form.value.academicYearId) {
        const active = taList.find((i) => i.isActive) || taList[0]
        form.value.academicYearId = active.id || active._id || ''
      }
    }

    if (gRes.status === 'fulfilled') {
      guruList.value = extractList(gRes.value)
    }

    const list = res.status === 'fulfilled' ? extractList(res.value) : []
    const gList = guruList.value

    classes.value = list.map((item) => {
      const hId = item.homeroomTeacherId || item.homeroomTeacher?.id || item.homeroomTeacher?._id || null
      let hName = item.homeroomTeacher?.name || item.homeroomTeacher?.nama || item.homeroom
      if ((!hName || hName === 'Belum Ditugaskan') && hId) {
        const foundG = gList.find((g) => (g.id || g._id) === hId)
        if (foundG) hName = foundG.name || foundG.nama
      }
      return {
        id: item.id || item._id,
        name: item.name || item.nama || 'Kelas',
        grade: item.grade || 'X',
        academicYearId: item.academicYearId || '',
        homeroom: hName || 'Belum Ditugaskan',
        homeroomId: hId,
        room: item.room || 'Ruang Kelas',
        studentsCount: item.studentsCount || item.students?.length || 0,
        capacity: Number(item.capacity || 36),
        assignments: item.assignments || [{ subject: 'Kurikulum Merdeka', teacher: 'Tim Pengajar' }],
        raw: item,
      }
    })

    if (classes.value.length > 0) {
      const current = selectedClass.value
        ? classes.value.find((c) => c.id === selectedClass.value.id) || classes.value[0]
        : classes.value[0]
      selectedClass.value = current
      await loadClassStudents(current.id)
      await refreshAssignedStudentsIndex(classes.value)
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat daftar kelas.'
  } finally {
    loading.value = false
  }
}

const loadClassStudents = async (classId) => {
  if (!classId) return
  loadingMembers.value = true
  try {
    const res = await getClassStudents(classId)
    const members = extractList(res)
    classStudents.value = members
    const target = classes.value.find((c) => c.id === classId)
    if (target) target.studentsCount = members.length
  } catch {
    classStudents.value = []
  } finally {
    loadingMembers.value = false
  }
}

const loadAllStudents = async () => {
  try {
    const collected = []
    let page = 1
    const limit = 100

    while (page <= 10) {
      const res = await getSiswaList({ page, limit })
      const list = extractList(res)
      collected.push(...list)

      const total = Number(res?.meta?.total ?? res?.total ?? 0)
      if (list.length < limit || (total > 0 && collected.length >= total)) {
        break
      }
      page += 1
    }

    allStudents.value = collected
  } catch {
    allStudents.value = []
  }
}

onMounted(() => {
  loadClasses()
  loadAllStudents()
})

const selectClassItem = (item) => {
  selectedClass.value = item
  loadClassStudents(item.id)
}

const openMembersModal = async () => {
  if (!selectedClass.value) return
  selectedStudentIds.value = []
  studentSearch.value = ''
  showMembersModal.value = true
  await Promise.all([
    loadClassStudents(selectedClass.value.id),
    loadAllStudents(),
    refreshAssignedStudentsIndex(classes.value),
  ])
}

const selectByCapacity = () => {
  const quota = remainingCapacity.value
  if (quota <= 0) {
    showToast('Kapasitas kelas ini sudah penuh.')
    return
  }
  const available = filteredAllStudents.value
    .filter((s) => !s.isAssigned)
    .slice(0, quota)
    .map((s) => s.id)
  selectedStudentIds.value = available
}

const selectFilteredStudents = () => {
  const ids = filteredAllStudents.value
    .filter((s) => !s.isAssigned)
    .map((s) => s.id)
  selectedStudentIds.value = [...new Set([...selectedStudentIds.value, ...ids])]
}

async function enrollInChunks(classId, ids) {
  const uniqueIds = [...new Set(ids.filter(Boolean))]
  let totalEnrolled = 0
  let totalAlready = 0
  let conflictChunks = 0

  for (let i = 0; i < uniqueIds.length; i += 100) {
    const chunk = uniqueIds.slice(i, i + 100)
    try {
      const res = await enrollStudents(classId, chunk)
      const data = res?.data || res
      totalEnrolled += Number(data?.enrolledCount ?? chunk.length)
      totalAlready += Number(data?.alreadyEnrolledCount ?? 0)
    } catch (err) {
      if (err?.status === 409 || err?.code === 'DUPLICATE_DATA' || err?.code === 'CONFLICT') {
        conflictChunks += 1
      } else {
        throw err
      }
    }
  }
  return { totalEnrolled, totalAlready, conflictChunks }
}

const handleEnrollSelected = async () => {
  if (!selectedClass.value?.id || selectedStudentIds.value.length === 0) return
  enrolling.value = true
  try {
    const safeIds = selectedStudentIds.value.filter((id) => !assignedStudentIds.value.has(id))
    if (safeIds.length === 0) {
      selectedStudentIds.value = []
      showToast('Semua siswa terpilih sudah terdaftar di rombel.')
      return
    }
    const { totalEnrolled, totalAlready, conflictChunks } = await enrollInChunks(
      selectedClass.value.id,
      safeIds
    )
    selectedStudentIds.value = []
    await Promise.all([
      loadClassStudents(selectedClass.value.id),
      refreshAssignedStudentsIndex(classes.value),
    ])
    if (conflictChunks > 0) {
      showToast(`Enroll selesai: ${totalEnrolled} masuk, ada konflik (409) pada sebagian data.`)
    } else {
      showToast(`Enroll selesai: ${totalEnrolled} masuk, ${totalAlready} sudah terdaftar.`)
    }
  } catch (err) {
    showToast(err?.message || 'Gagal mendaftarkan siswa ke kelas.')
  } finally {
    enrolling.value = false
  }
}

const openCreateModal = () => {
  isEditing.value = false
  const activeTa = tahunAjaranList.value.find((i) => i.isActive) || tahunAjaranList.value[0]
  form.value = {
    id: null,
    name: '',
    grade: 'X',
    academicYearId: activeTa ? (activeTa.id || activeTa._id) : '',
    homeroomTeacherId: '',
  }
  showModal.value = true
}

const openEditModal = (item) => {
  selectedClass.value = item
  isEditing.value = true
  form.value = {
    id: item.id,
    name: item.name,
    grade: item.grade || 'X',
    academicYearId: item.academicYearId || (tahunAjaranList.value[0]?.id || ''),
    homeroomTeacherId: item.homeroomId || '',
  }
  showModal.value = true
}

const saveClass = async () => {
  if (!form.value.name || !form.value.grade || !form.value.academicYearId) {
    showToast('Nama kelas, tingkat, dan tahun ajaran wajib diisi.')
    return
  }
  try {
    if (isEditing.value && form.value.id) {
      await updateKelas(form.value.id, {
        name: form.value.name,
        grade: form.value.grade,
        academicYearId: form.value.academicYearId,
      })
      if (form.value.homeroomTeacherId) {
        try {
          await setHomeroom(form.value.id, form.value.homeroomTeacherId)
        } catch (e) {
          const errMsg = e?.message || ''
          if (errMsg.includes('HOMEROOM_TEACHER_CONFLICT') || errMsg.toLowerCase().includes('sudah menjadi wali kelas')) {
            showToast('Kelas diperbarui, namun Wali Kelas bentrok.')
            showModal.value = false
            loadClasses()
            return
          }
          throw e
        }
      }
      showToast('Kelas berhasil diperbarui.')
    } else {
      const payload = {
        name: form.value.name,
        grade: form.value.grade,
        academicYearId: form.value.academicYearId,
      }
      if (form.value.homeroomTeacherId) {
        payload.homeroomTeacherId = form.value.homeroomTeacherId
      }
      await createKelas(payload)
      showToast('Kelas berhasil ditambahkan.')
    }
    showModal.value = false
    loadClasses()
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan kelas.')
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
