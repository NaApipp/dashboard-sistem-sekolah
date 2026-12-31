<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Copy,
  Plus,
  Send,
  X,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Pencil,
  Trash2,
  Search,
  Clock,
  Users,
  School,
  BookMarked,
  CalendarDays,
} from 'lucide-vue-next'
import {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
} from '../../services/api/schedule'
import { getTahunAjaranList } from '../../services/api/tahunAjaran'
import { getKelasList } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'
import { getMapelList } from '../../services/api/mapel'

const route = useRoute()
const router = useRouter()
const schoolSlug = computed(
  () => route.params.schoolSlug || route.params.tenantSlug || 'sma-testing'
)

const validTabs = ['kelas', 'guru', 'ruang', 'sekolah', 'ringkasan']
const activeView = ref(validTabs.includes(String(route.query.tab)) ? String(route.query.tab) : 'kelas') // 'kelas' | 'guru' | 'ruang' | 'sekolah' | 'ringkasan'
const activeModal = ref(null) // null | 'assign' | 'bulk'
const loading = ref(false)
const saving = ref(false)
const errorMessage = ref('')
const modalError = ref('')

// Master data from API
const academicYears = ref([])
const classes = ref([])
const teachers = ref([])
const subjects = ref([])
const schedules = ref([])

// Filter Toolbar State
const filters = ref({
  academicYearId: '',
  semester: 'ganjil',
  classId: '',
  teacherId: '',
  subjectId: '',
  day: '',
  search: '',
})

// Modal Assign (Create / Edit) State
const editingId = ref(null)
const assignForm = ref({
  academicYearId: '',
  semester: 'ganjil',
  classId: '',
  subjectId: '',
  teacherId: '',
  day: 'senin',
  startTime: '07:00',
  endTime: '07:45',
})

// Modal Bulk Copy State
const bulkForm = ref({
  sourceClassId: '',
  targetClassId: '',
})
const bulkProgress = ref({ running: false, summary: '' })

const toast = ref({ visible: false, message: '', type: 'info' })
let toastTimer = null

const viewTabs = [
  { id: 'kelas', label: 'Jadwal Kelas' },
  { id: 'guru', label: 'Jadwal Guru' },
  { id: 'ruang', label: 'Jadwal Ruang' },
  { id: 'sekolah', label: 'Jadwal Sekolah' },
  { id: 'ringkasan', label: 'Ringkasan & Statistik' },
]

const dayOptions = [
  { value: 'senin', label: 'Senin' },
  { value: 'selasa', label: 'Selasa' },
  { value: 'rabu', label: 'Rabu' },
  { value: 'kamis', label: 'Kamis' },
  { value: 'jumat', label: 'Jumat' },
  { value: 'sabtu', label: 'Sabtu' },
]

const defaultTimeSlots = [
  { label: 'Jam ke-1', start: '07:00', end: '07:45' },
  { label: 'Jam ke-2', start: '07:45', end: '08:30' },
  { label: 'Istirahat 1', start: '08:30', end: '09:00', isBreak: true, text: 'ISTIRAHAT PAGI (30 MENIT)' },
  { label: 'Jam ke-3', start: '09:00', end: '09:45' },
  { label: 'Jam ke-4', start: '09:45', end: '10:30' },
  { label: 'Jam ke-5', start: '10:30', end: '11:15' },
  { label: 'Jam ke-6', start: '11:15', end: '12:00' },
  { label: 'Istirahat 2', start: '12:00', end: '12:30', isBreak: true, text: 'ISTIRAHAT SIANG / ISHOMA (30 MENIT)' },
  { label: 'Jam ke-7', start: '12:30', end: '13:15' },
  { label: 'Jam ke-8', start: '13:15', end: '14:00' },
]

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const getId = (item) => String(item?.id ?? item?._id ?? '')

function showToast(message, type = 'info') {
  toast.value = { visible: true, message, type }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3000)
}

function toMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return 0
  const [h, m] = timeStr.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

function isOverlapping(aStart, aEnd, bStart, bEnd) {
  return toMinutes(aStart) < toMinutes(bEnd) && toMinutes(bStart) < toMinutes(aEnd)
}

function dayLabel(dayVal) {
  const found = dayOptions.find((d) => d.value === String(dayVal || '').toLowerCase())
  return found ? found.label : dayVal || '-'
}

function teacherShortCode(teacher) {
  if (!teacher) return 'GR'
  const nip = String(teacher.nip || '')
  if (nip.length >= 4) return nip.slice(-4)
  return String(teacher.name || 'GR').slice(0, 4).toUpperCase()
}

function getToneForSchedule(item, index = 0) {
  if (conflictIds.value.has(getId(item))) return 'conflict'
  const palette = ['primary', 'accent', 'success']
  const sid = String(item.subjectId || '')
  const hash = sid
    ? sid.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
    : index
  return palette[hash % palette.length]
}

function toneCardClass(tone) {
  switch (tone) {
    case 'primary':
      return 'bg-primary-soft border-primary/25 text-on-primary-soft'
    case 'accent':
      return 'bg-accent-soft border-accent/30 text-on-accent-soft'
    case 'success':
      return 'bg-success-soft border-success/25 text-on-success-soft'
    case 'conflict':
      return 'bg-warning-soft border-error text-error'
    default:
      return 'bg-surface border-border text-text-primary'
  }
}

function tonePillClass(tone) {
  switch (tone) {
    case 'primary':
      return 'bg-primary text-on-primary'
    case 'accent':
      return 'bg-secondary text-on-secondary'
    case 'success':
      return 'bg-success text-on-primary'
    case 'conflict':
      return 'bg-error text-on-error'
    default:
      return 'bg-secondary text-on-secondary'
  }
}

// Conflict Detection (across all loaded schedules for active academicYearId + semester)
const conflictPairs = computed(() => {
  const pairs = []
  const list = schedules.value
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i]
      const b = list[j]
      if (a.day !== b.day) continue
      if (a.academicYearId !== b.academicYearId) continue
      if (a.semester !== b.semester) continue
      if (!isOverlapping(a.startTime, a.endTime, b.startTime, b.endTime)) continue

      const sameTeacher = a.teacherId && a.teacherId === b.teacherId
      const sameClass = a.classId && a.classId === b.classId
      if (sameTeacher || sameClass) {
        pairs.push({
          a,
          b,
          reason: sameTeacher && sameClass
            ? 'Guru & Kelas Bentrok'
            : sameTeacher
              ? 'Guru Bentrok'
              : 'Kelas Bentrok',
        })
      }
    }
  }
  return pairs
})

const conflictIds = computed(() => {
  const set = new Set()
  for (const p of conflictPairs.value) {
    set.add(getId(p.a))
    set.add(getId(p.b))
  }
  return set
})

// Filtered schedules (for table & grid)
const visibleDays = computed(() => {
  if (filters.value.day) {
    return dayOptions.filter((d) => d.value === filters.value.day)
  }
  return dayOptions
})

const filteredSchedules = computed(() => {
  const q = filters.value.search.trim().toLowerCase()
  return schedules.value.filter((item) => {
    if (filters.value.subjectId && item.subjectId !== filters.value.subjectId) return false
    if (filters.value.day && item.day !== filters.value.day) return false
    if (activeView.value === 'sekolah') {
      if (filters.value.classId && item.classId !== filters.value.classId) return false
      if (filters.value.teacherId && item.teacherId !== filters.value.teacherId) return false
    }
    if (q) {
      const hay = [
        item.class?.name,
        item.subject?.name,
        item.subject?.code,
        item.teacher?.name,
        item.teacher?.nip,
        item.day,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const activeClassObj = computed(() =>
  classes.value.find((c) => getId(c) === filters.value.classId) || null
)

const activeTeacherObj = computed(() =>
  teachers.value.find((t) => getId(t) === filters.value.teacherId) || null
)

// Grid rows: combine defaultTimeSlots + any custom times found in schedules
const gridSchedulesForTab = computed(() => {
  const base = filteredSchedules.value
  if (activeView.value === 'kelas' || activeView.value === 'ruang') {
    if (!filters.value.classId) return base
    return base.filter((s) => s.classId === filters.value.classId)
  }
  if (activeView.value === 'guru') {
    if (!filters.value.teacherId) return base
    return base.filter((s) => s.teacherId === filters.value.teacherId)
  }
  return base
})

const gridRows = computed(() => {
  const rows = defaultTimeSlots.map((slot) => ({ ...slot }))
  const existingKeys = new Set(
    rows.filter((r) => !r.isBreak).map((r) => `${r.start}-${r.end}`)
  )
  for (const s of gridSchedulesForTab.value) {
    const key = `${s.startTime}-${s.endTime}`
    if (!existingKeys.has(key) && s.startTime && s.endTime) {
      existingKeys.add(key)
      rows.push({
        label: 'Slot Kustom',
        start: s.startTime,
        end: s.endTime,
      })
    }
  }
  rows.sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
  return rows
})

function getItemsForCell(dayVal, row) {
  return gridSchedulesForTab.value.filter((s) => {
    if (s.day !== dayVal) return false
    if (s.startTime === row.start && s.endTime === row.end) return true
    return isOverlapping(s.startTime, s.endTime, row.start, row.end)
  })
}

const currentHeading = computed(() => {
  if (activeView.value === 'kelas') {
    return activeClassObj.value
      ? `Jadwal Mingguan: Kelas ${activeClassObj.value.name}`
      : 'Jadwal Mingguan: Pilih Kelas'
  }
  if (activeView.value === 'guru') {
    return activeTeacherObj.value
      ? `Jadwal Mengajar Guru: ${activeTeacherObj.value.name}`
      : 'Jadwal Mengajar Guru: Pilih Guru'
  }
  if (activeView.value === 'ruang') {
    return activeClassObj.value
      ? `Jadwal Penggunaan Ruang Kelas: ${activeClassObj.value.name}`
      : 'Jadwal Penggunaan Ruang Kelas'
  }
  return 'Jadwal Lintas Sekolah'
})

const currentBadgeLabel = computed(() => {
  if (activeView.value === 'guru') {
    const totalMinutes = gridSchedulesForTab.value.reduce(
      (sum, s) => sum + Math.max(0, toMinutes(s.endTime) - toMinutes(s.startTime)),
      0
    )
    const hours = (totalMinutes / 60).toFixed(1)
    return `${gridSchedulesForTab.value.length} Sesi • ${hours} Jam/Minggu`
  }
  if (activeView.value === 'ruang') {
    const availableSlots = defaultTimeSlots.filter((r) => !r.isBreak).length * dayOptions.length
    const usedSlots = gridSchedulesForTab.value.length
    const pct = availableSlots > 0 ? Math.round((usedSlots / availableSlots) * 100) : 0
    return `Utilisasi ${pct}% (${usedSlots}/${availableSlots} Slot)`
  }
  return `${gridSchedulesForTab.value.length} Sesi Terisi`
})

// Stats for Ringkasan & Statistik tab
const summaryStats = computed(() => {
  const totalSchedules = schedules.value.length
  const teacherIdsScheduled = new Set(schedules.value.map((s) => s.teacherId).filter(Boolean))
  const classIdsScheduled = new Set(schedules.value.map((s) => s.classId).filter(Boolean))
  const subjectIdsScheduled = new Set(schedules.value.map((s) => s.subjectId).filter(Boolean))
  const totalMinutes = schedules.value.reduce(
    (sum, s) => sum + Math.max(0, toMinutes(s.endTime) - toMinutes(s.startTime)),
    0
  )
  const totalHours = (totalMinutes / 60).toFixed(1)

  return [
    { label: 'Total Sesi Jadwal', value: totalSchedules, icon: CalendarDays, tone: 'text-text-primary' },
    { label: 'Total Jam', value: `${totalHours} jam`, icon: Clock, tone: 'text-primary' },
    { label: 'Guru Terjadwal', value: `${teacherIdsScheduled.size} / ${teachers.value.length}`, icon: Users, tone: 'text-text-primary' },
    { label: 'Kelas Terjadwal', value: `${classIdsScheduled.size} / ${classes.value.length}`, icon: School, tone: 'text-text-primary' },
    { label: 'Mapel Terjadwal', value: `${subjectIdsScheduled.size} / ${subjects.value.length}`, icon: BookMarked, tone: 'text-success' },
    { label: 'Konflik Terdeteksi', value: conflictPairs.value.length, icon: AlertTriangle, tone: conflictPairs.value.length > 0 ? 'text-error' : 'text-success' },
  ]
})

const unscheduledTeachers = computed(() => {
  const scheduled = new Set(schedules.value.map((s) => s.teacherId))
  return teachers.value.filter((t) => !scheduled.has(getId(t)))
})

const unscheduledClasses = computed(() => {
  const scheduled = new Set(schedules.value.map((s) => s.classId))
  return classes.value.filter((c) => !scheduled.has(getId(c)))
})

// Data Loaders
async function loadMasterData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [taRes, clsRes, tchRes, sbjRes] = await Promise.all([
      getTahunAjaranList({ page: 1, limit: 100 }),
      getKelasList({ page: 1, limit: 100 }),
      getGuruList({ page: 1, limit: 100 }),
      getMapelList({ page: 1, limit: 100 }),
    ])

    academicYears.value = extractList(taRes)
    classes.value = extractList(clsRes)
    teachers.value = extractList(tchRes)
    subjects.value = extractList(sbjRes)

    const activeTa = academicYears.value.find((t) => t.isActive) || academicYears.value[0]
    if (route.query.academicYearId && academicYears.value.some((t) => getId(t) === String(route.query.academicYearId))) {
      filters.value.academicYearId = String(route.query.academicYearId)
    } else if (activeTa && !filters.value.academicYearId) {
      filters.value.academicYearId = getId(activeTa)
    }
    if (route.query.semester === 'ganjil' || route.query.semester === 'genap') {
      filters.value.semester = String(route.query.semester)
    } else if (activeTa) {
      filters.value.semester = String(activeTa.activeSemester || 'ganjil').toLowerCase()
    }
    if (route.query.classId && classes.value.some((c) => getId(c) === String(route.query.classId))) {
      filters.value.classId = String(route.query.classId)
    } else if (classes.value[0] && !filters.value.classId) {
      filters.value.classId = getId(classes.value[0])
    }
    if (route.query.teacherId && teachers.value.some((t) => getId(t) === String(route.query.teacherId))) {
      filters.value.teacherId = String(route.query.teacherId)
    } else if (teachers.value[0] && !filters.value.teacherId) {
      filters.value.teacherId = getId(teachers.value[0])
    }
    if (classes.value.length >= 2) {
      bulkForm.value.sourceClassId = getId(classes.value[0])
      bulkForm.value.targetClassId = getId(classes.value[1])
    } else if (classes.value[0]) {
      bulkForm.value.sourceClassId = getId(classes.value[0])
    }

    await loadSchedules()
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data master penjadwalan.'
  } finally {
    loading.value = false
  }
}

async function loadSchedules() {
  loading.value = true
  errorMessage.value = ''
  try {
    const params = {
      page: 1,
      limit: 100,
      ...(filters.value.academicYearId ? { academicYearId: filters.value.academicYearId } : {}),
      ...(filters.value.semester ? { semester: filters.value.semester } : {}),
    }
    const res = await getSchedules(params)
    const items = extractList(res)
    const total = res?.meta?.total ?? items.length
    const all = [...items]

    if (total > 100) {
      const totalPages = Math.min(Math.ceil(total / 100), 10)
      for (let p = 2; p <= totalPages; p++) {
        const nextRes = await getSchedules({ ...params, page: p })
        all.push(...extractList(nextRes))
      }
    }

    schedules.value = all
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat jadwal pelajaran dari server.'
    schedules.value = []
  } finally {
    loading.value = false
  }
}

watch(
  () => [filters.value.academicYearId, filters.value.semester],
  ([taId]) => {
    if (taId) loadSchedules()
  }
)

watch(
  () => [
    activeView.value,
    filters.value.academicYearId,
    filters.value.semester,
    filters.value.classId,
    filters.value.teacherId,
  ],
  ([tab, academicYearId, semester, classId, teacherId]) => {
    const query = {
      ...(tab ? { tab } : {}),
      ...(academicYearId ? { academicYearId } : {}),
      ...(semester ? { semester } : {}),
      ...(classId ? { classId } : {}),
      ...(teacherId ? { teacherId } : {}),
    }
    router.replace({ query }).catch(() => {})
  }
)

// Modal Handlers
function openCreateModal(day = 'senin', row = null) {
  editingId.value = null
  modalError.value = ''
  assignForm.value = {
    academicYearId: filters.value.academicYearId || getId(academicYears.value[0]),
    semester: filters.value.semester || 'ganjil',
    classId: filters.value.classId || getId(classes.value[0]),
    subjectId: filters.value.subjectId || getId(subjects.value[0]),
    teacherId: filters.value.teacherId || getId(teachers.value[0]),
    day: day || 'senin',
    startTime: row?.start || '07:00',
    endTime: row?.end || '07:45',
  }
  activeModal.value = 'assign'
}

function openEditModal(item) {
  editingId.value = getId(item)
  modalError.value = ''
  assignForm.value = {
    academicYearId: item.academicYearId || filters.value.academicYearId,
    semester: item.semester || filters.value.semester,
    classId: item.classId || '',
    subjectId: item.subjectId || '',
    teacherId: item.teacherId || '',
    day: item.day || 'senin',
    startTime: item.startTime || '07:00',
    endTime: item.endTime || '07:45',
  }
  activeModal.value = 'assign'
}

function duplicateCurrentToNextDay() {
  const idx = dayOptions.findIndex((d) => d.value === assignForm.value.day)
  const nextDay = dayOptions[(idx + 1) % dayOptions.length].value
  editingId.value = null
  assignForm.value.day = nextDay
  modalError.value = ''
  showToast(`Form diduplikasi ke hari ${dayLabel(nextDay)}. Klik Simpan Jadwal untuk menambahkan.`)
}

const formConflictPreview = computed(() => {
  if (!assignForm.value.day || !assignForm.value.startTime || !assignForm.value.endTime) return null
  return schedules.value.find((s) => {
    if (editingId.value && getId(s) === editingId.value) return false
    if (s.day !== assignForm.value.day) return false
    if (s.academicYearId !== assignForm.value.academicYearId) return false
    if (s.semester !== assignForm.value.semester) return false
    if (!isOverlapping(s.startTime, s.endTime, assignForm.value.startTime, assignForm.value.endTime)) return false
    return s.teacherId === assignForm.value.teacherId || s.classId === assignForm.value.classId
  }) || null
})

async function submitAssign() {
  modalError.value = ''
  if (!assignForm.value.academicYearId || !assignForm.value.classId || !assignForm.value.subjectId || !assignForm.value.teacherId) {
    modalError.value = 'Tahun ajaran, kelas, mata pelajaran, dan guru wajib dipilih.'
    return
  }
  if (toMinutes(assignForm.value.endTime) <= toMinutes(assignForm.value.startTime)) {
    modalError.value = 'Jam selesai harus lebih besar dari jam mulai.'
    return
  }

  const payload = {
    academicYearId: assignForm.value.academicYearId,
    semester: assignForm.value.semester,
    classId: assignForm.value.classId,
    subjectId: assignForm.value.subjectId,
    teacherId: assignForm.value.teacherId,
    day: assignForm.value.day,
    startTime: assignForm.value.startTime,
    endTime: assignForm.value.endTime,
  }

  saving.value = true
  try {
    if (editingId.value) {
      await updateSchedule(editingId.value, payload)
      showToast('Jadwal berhasil diperbarui.', 'success')
    } else {
      await createSchedule(payload)
      showToast('Jadwal baru berhasil ditambahkan.', 'success')
    }
    activeModal.value = null
    await loadSchedules()
  } catch (err) {
    modalError.value =
      err?.code === 'SCHEDULE_CONFLICT' || err?.status === 409
        ? err?.message || 'Jadwal bentrok dengan kelas atau guru lain pada jam tersebut (409).'
        : err?.message || 'Gagal menyimpan jadwal.'
  } finally {
    saving.value = false
  }
}

async function handleDelete(id = editingId.value) {
  if (!id) return
  saving.value = true
  modalError.value = ''
  try {
    await deleteSchedule(id)
    showToast('Jadwal berhasil dihapus.', 'success')
    if (activeModal.value === 'assign') activeModal.value = null
    await loadSchedules()
  } catch (err) {
    modalError.value = err?.message || 'Gagal menghapus jadwal.'
    showToast(modalError.value, 'error')
  } finally {
    saving.value = false
  }
}

async function submitBulkCopy() {
  const { sourceClassId, targetClassId } = bulkForm.value
  if (!sourceClassId || !targetClassId || sourceClassId === targetClassId) {
    bulkProgress.value = { running: false, summary: 'Pilih kelas sumber dan kelas tujuan yang berbeda.' }
    return
  }
  const sourceItems = schedules.value.filter((s) => s.classId === sourceClassId)
  if (sourceItems.length === 0) {
    bulkProgress.value = { running: false, summary: 'Kelas sumber belum memiliki jadwal untuk disalin.' }
    return
  }

  bulkProgress.value = { running: true, summary: `Menyalin ${sourceItems.length} sesi jadwal...` }
  let successCount = 0
  let conflictCount = 0

  for (const item of sourceItems) {
    try {
      await createSchedule({
        academicYearId: item.academicYearId,
        semester: item.semester,
        classId: targetClassId,
        subjectId: item.subjectId,
        teacherId: item.teacherId,
        day: item.day,
        startTime: item.startTime,
        endTime: item.endTime,
      })
      successCount++
    } catch {
      conflictCount++
    }
  }

  bulkProgress.value = {
    running: false,
    summary: `Selesai: ${successCount} berhasil disalin, ${conflictCount} gagal/bentrok.`,
  }
  showToast(bulkProgress.value.summary)
  await loadSchedules()
}

function handleTeacherClick(teacher) {
  if (!teacher) return
  showToast(`${teacher.name}${teacher.nip ? ` • NIP ${teacher.nip}` : ''}`)
}

onMounted(() => {
  loadMasterData()
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="flex flex-col gap-gutter-md">
    <!-- Action Header Strip -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div class="flex flex-wrap items-center gap-2">
        <h1 class="font-headline text-title-md text-text-primary">
          Manajemen Jadwal Pelajaran
        </h1>
        <span
          class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
          :class="conflictPairs.length > 0 ? 'bg-warning-soft text-on-warning-soft' : 'bg-success-soft text-on-success-soft'"
        >
          {{ schedules.length }} Sesi • {{ conflictPairs.length }} Konflik
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"
          :disabled="loading"
          @click="loadSchedules"
        >
          <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': loading }" />
          <span>Muat Ulang</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"
          @click="bulkProgress = { running: false, summary: '' }; activeModal = 'bulk'"
        >
          <Copy class="w-4 h-4" />
          <span>Salin / Massal</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer"
          @click="openCreateModal('senin', null)"
        >
          <Plus class="w-4 h-4" />
          <span>Tambah Jadwal</span>
        </button>
        <RouterLink
          :to="`/${schoolSlug}/sekolah/jadwal-konfigurasi`"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-on-secondary font-label text-label-sm"
        >
          <Send class="w-4 h-4" />
          <span>Pengaturan Jam</span>
        </RouterLink>
      </div>
    </div>

    <!-- Error Banner -->
    <div
      v-if="errorMessage"
      role="alert"
      class="bg-surface border border-error/40 rounded-xl p-4 flex items-center justify-between gap-3 text-error text-body-sm"
    >
      <div class="flex items-center gap-2">
        <AlertTriangle class="w-4 h-4 shrink-0" />
        <span>{{ errorMessage }}</span>
      </div>
      <button
        type="button"
        class="px-3 py-1 rounded-md border border-error text-error font-label text-label-sm cursor-pointer"
        @click="loadMasterData"
      >
        Coba Lagi
      </button>
    </div>

    <!-- View Switcher + Filter Toolbar -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
          <button
            v-for="tab in viewTabs"
            :key="tab.id"
            type="button"
            :class="[
              'px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors duration-state-change',
              activeView === tab.id
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-on-surface-subtle hover:text-text-primary',
            ]"
            @click="activeView = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="flex items-center gap-3 font-label text-label-sm">
          <span class="inline-flex items-center gap-1.5" :class="conflictPairs.length > 0 ? 'text-error' : 'text-text-secondary'">
            <span class="w-2.5 h-2.5 rounded-full" :class="conflictPairs.length > 0 ? 'bg-error' : 'bg-success'" />
            {{ conflictPairs.length }} Konflik
          </span>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        <select v-model="filters.academicYearId" aria-label="Tahun Ajaran" class="rounded-md border-border text-label-sm">
          <option v-for="ta in academicYears" :key="getId(ta)" :value="getId(ta)">
            TA {{ ta.year }}
          </option>
        </select>

        <select v-model="filters.semester" aria-label="Semester" class="rounded-md border-border text-label-sm">
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>

        <select
          v-model="filters.classId"
          aria-label="Pilih Kelas"
          class="rounded-md border-border text-label-sm font-medium"
        >
          <option v-if="activeView === 'sekolah'" value="">Semua Kelas</option>
          <option v-for="cls in classes" :key="getId(cls)" :value="getId(cls)">
            {{ cls.name }}
          </option>
        </select>

        <select v-model="filters.teacherId" aria-label="Pilih Guru" class="rounded-md border-border text-label-sm">
          <option v-if="activeView !== 'guru'" value="">Semua Guru</option>
          <option v-for="t in teachers" :key="getId(t)" :value="getId(t)">
            {{ t.name }}
          </option>
        </select>

        <select v-model="filters.subjectId" aria-label="Pilih Mapel" class="rounded-md border-border text-label-sm">
          <option value="">Semua Mapel</option>
          <option v-for="sbj in subjects" :key="getId(sbj)" :value="getId(sbj)">
            {{ sbj.name }}
          </option>
        </select>

        <select v-model="filters.day" aria-label="Pilih Hari" class="rounded-md border-border text-label-sm">
          <option value="">Senin – Sabtu</option>
          <option v-for="d in dayOptions" :key="d.value" :value="d.value">
            {{ d.label }}
          </option>
        </select>

        <div class="relative">
          <Search class="w-3.5 h-3.5 text-text-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            v-model.trim="filters.search"
            type="text"
            placeholder="Cari mapel/guru..."
            class="w-full pl-8 rounded-md border-border text-label-sm"
          >
        </div>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div
      v-if="loading && schedules.length === 0"
      class="bg-surface border border-border rounded-xl p-10 text-center text-text-secondary text-body-sm"
    >
      Memuat data jadwal dari server...
    </div>

    <!-- PANEL A: WEEKLY GRID (Jadwal Kelas, Jadwal Guru, Jadwal Ruang) -->
    <section
      v-else-if="activeView === 'kelas' || activeView === 'guru' || activeView === 'ruang'"
      class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
    >
      <div class="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
        <div>
          <h2 class="font-headline text-title-md text-text-primary">
            {{ currentHeading }}
          </h2>
          <p class="font-body text-body-sm text-on-surface-subtle">
            <template v-if="activeView === 'ruang'">
              Ruangan dipetakan per kelas/rombel (API backend belum memiliki field ruang terpisah).
            </template>
            <template v-else>
              Klik sel kosong untuk menambah jadwal, atau klik kartu jadwal untuk edit/duplikat/hapus.
            </template>
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary tabular-nums">
          {{ currentBadgeLabel }}
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[900px]">
          <thead class="sticky top-0 bg-surface-subtle border-b border-border">
            <tr>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-32">Jam &amp; Waktu</th>
              <th
                v-for="day in visibleDays"
                :key="day.value"
                class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle"
              >
                {{ day.label }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <template v-for="(row, rIdx) in gridRows" :key="`${row.label}-${row.start}`">
              <tr v-if="row.isBreak" class="bg-surface-subtle">
                <td class="px-3 py-2 border-r border-border">
                  <p class="font-label text-label-sm text-on-surface-subtle">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-on-surface-subtle tabular-nums">{{ row.start }}–{{ row.end }}</p>
                </td>
                <td :colspan="visibleDays.length" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle tracking-wide">
                  {{ row.text }}
                </td>
              </tr>

              <tr v-else>
                <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border align-top">
                  <p class="font-label text-label-sm text-text-primary">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-text-secondary tabular-nums">{{ row.start }}–{{ row.end }}</p>
                </td>
                <td v-for="day in visibleDays" :key="day.value" class="p-1.5 align-top">
                  <div class="flex flex-col gap-1.5">
                    <div
                      v-for="(item, iIdx) in getItemsForCell(day.value, row)"
                      :key="getId(item)"
                      :class="[
                        'p-2 rounded-lg border cursor-pointer hover:shadow-sm transition-shadow duration-card-hover',
                        toneCardClass(getToneForSchedule(item, rIdx + iIdx)),
                      ]"
                      @click="openEditModal(item)"
                    >
                      <div class="flex items-center justify-between gap-1">
                        <span class="font-label text-label-sm truncate">
                          {{ item.subject?.name || 'Mapel' }}
                        </span>
                        <button
                          type="button"
                          :class="[
                            'px-1.5 py-0.5 rounded font-mono text-mono-sm shrink-0 cursor-pointer',
                            tonePillClass(getToneForSchedule(item, rIdx + iIdx)),
                          ]"
                          @click.stop="handleTeacherClick(item.teacher)"
                        >
                          {{ teacherShortCode(item.teacher) }}
                        </button>
                      </div>
                      <p class="text-label-sm mt-1 truncate">
                        {{ activeView === 'guru' ? (item.class?.name || '-') : (item.teacher?.name || '-') }}
                      </p>
                      <p v-if="item.startTime !== row.start || item.endTime !== row.end" class="font-mono text-[11px] opacity-80">
                        {{ item.startTime }}–{{ item.endTime }}
                      </p>
                    </div>

                    <button
                      v-if="getItemsForCell(day.value, row).length === 0"
                      type="button"
                      class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
                      @click="openCreateModal(day.value, row)"
                    >
                      + Isi Jam
                    </button>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </section>

    <!-- PANEL B: JADWAL SEKOLAH (Cross-school table with Edit/Delete) -->
    <section
      v-else-if="activeView === 'sekolah'"
      class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
    >
      <div class="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
        <div>
          <h2 class="font-headline text-title-md text-text-primary">Jadwal Lintas Sekolah</h2>
          <p class="font-body text-body-sm text-on-surface-subtle">
            Seluruh sesi jadwal dari semua kelas &amp; guru. Gunakan filter atau pencarian untuk mengedit/menghapus cepat.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary tabular-nums">
          {{ filteredSchedules.length }} Data
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[780px]">
          <thead class="bg-surface-subtle border-b border-border">
            <tr>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Hari</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Waktu</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Guru Pengampu</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="filteredSchedules.length === 0">
              <td colspan="7" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada jadwal yang sesuai filter. Klik <strong>Tambah Jadwal</strong> untuk mulai mengisi.
              </td>
            </tr>
            <tr v-for="item in filteredSchedules" :key="getId(item)" class="hover:bg-surface-subtle/50">
              <td class="px-4 py-3 font-medium text-text-primary">{{ dayLabel(item.day) }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ item.startTime }}–{{ item.endTime }}</td>
              <td class="px-4 py-3">{{ item.class?.name || '-' }}</td>
              <td class="px-4 py-3">{{ item.subject?.name || '-' }}</td>
              <td class="px-4 py-3">{{ item.teacher?.name || '-' }}</td>
              <td class="px-4 py-3">
                <span
                  v-if="conflictIds.has(getId(item))"
                  class="px-2 py-0.5 rounded-full bg-warning-soft text-error font-label text-label-sm"
                >
                  Konflik
                </span>
                <span
                  v-else
                  class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm"
                >
                  Normal
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    class="p-1.5 rounded-md border border-border hover:bg-surface-subtle text-text-primary cursor-pointer"
                    title="Edit jadwal"
                    @click="openEditModal(item)"
                  >
                    <Pencil class="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    class="p-1.5 rounded-md border border-error/40 hover:bg-error/10 text-error cursor-pointer"
                    title="Hapus jadwal"
                    @click="handleDelete(getId(item))"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- PANEL C: RINGKASAN & STATISTIK -->
    <section v-else class="flex flex-col gap-gutter-md">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
        <article
          v-for="stat in summaryStats"
          :key="stat.label"
          class="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col gap-1"
        >
          <div class="flex items-center justify-between">
            <span class="font-label text-label-sm text-text-secondary">{{ stat.label }}</span>
            <component :is="stat.icon" class="w-4 h-4 text-text-muted" />
          </div>
          <p :class="['font-headline text-title-lg tabular-nums mt-1', stat.tone]">
            {{ stat.value }}
          </p>
        </article>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <!-- Conflicts Card -->
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
          <h3 class="font-headline text-title-md text-text-primary">Konflik Jadwal Terdeteksi</h3>
          <p v-if="conflictPairs.length === 0" class="text-body-sm text-success">
            Tidak ada konflik guru maupun kelas pada tahun ajaran dan semester yang dipilih.
          </p>
          <ul v-else class="divide-y divide-border font-body text-body-sm">
            <li
              v-for="(pair, idx) in conflictPairs"
              :key="idx"
              class="py-2.5 flex items-center justify-between gap-2"
            >
              <div>
                <p class="font-label text-error">{{ pair.reason }} • {{ dayLabel(pair.a.day) }} {{ pair.a.startTime }}–{{ pair.a.endTime }}</p>
                <p class="text-text-secondary text-label-sm">
                  {{ pair.a.class?.name }} ({{ pair.a.subject?.name }}) ↔ {{ pair.b.class?.name }} ({{ pair.b.subject?.name }})
                </p>
              </div>
              <button
                type="button"
                class="px-2.5 py-1 rounded-md border border-border text-label-sm font-label cursor-pointer shrink-0"
                @click="openEditModal(pair.b)"
              >
                Perbaiki
              </button>
            </li>
          </ul>
        </article>

        <!-- Unscheduled Card -->
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
          <h3 class="font-headline text-title-md text-text-primary">Guru &amp; Kelas Belum Terjadwal</h3>
          <div class="flex flex-col gap-2 text-body-sm">
            <p class="font-label text-label-sm text-text-secondary">
              Guru belum punya jadwal ({{ unscheduledTeachers.length }}):
            </p>
            <p v-if="unscheduledTeachers.length === 0" class="text-success">Semua guru sudah terjadwal.</p>
            <div v-else class="flex flex-wrap gap-1.5">
              <span
                v-for="t in unscheduledTeachers"
                :key="getId(t)"
                class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft text-label-sm"
              >
                {{ t.name }}
              </span>
            </div>

            <p class="font-label text-label-sm text-text-secondary mt-2">
              Kelas belum punya jadwal ({{ unscheduledClasses.length }}):
            </p>
            <p v-if="unscheduledClasses.length === 0" class="text-success">Semua kelas sudah terjadwal.</p>
            <div v-else class="flex flex-wrap gap-1.5">
              <span
                v-for="c in unscheduledClasses"
                :key="getId(c)"
                class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft text-label-sm"
              >
                {{ c.name }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- MODAL: ADD / EDIT SCHEDULE -->
    <div
      v-if="activeModal === 'assign'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="activeModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">
            {{ editingId ? 'Edit Jadwal Pelajaran' : 'Tambah Jadwal Pelajaran' }}
          </h2>
          <button
            type="button"
            class="p-1 text-text-secondary cursor-pointer"
            aria-label="Tutup modal"
            @click="activeModal = null"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <div
          v-if="formConflictPreview"
          class="p-3 rounded-lg bg-warning-soft/60 border border-error flex items-start gap-2.5"
        >
          <AlertTriangle class="w-4 h-4 text-error mt-0.5 shrink-0" />
          <div class="font-body text-body-sm">
            <p class="font-label text-error">Potensi Konflik Terdeteksi</p>
            <p class="text-text-primary">
              Bentrok dengan <strong>{{ formConflictPreview.class?.name }}</strong>
              ({{ formConflictPreview.subject?.name }} — {{ formConflictPreview.teacher?.name }})
              pada {{ dayLabel(formConflictPreview.day) }} {{ formConflictPreview.startTime }}–{{ formConflictPreview.endTime }}.
            </p>
          </div>
        </div>

        <div
          v-if="modalError"
          role="alert"
          class="p-3 rounded-lg bg-error/10 border border-error/40 text-error text-body-sm"
        >
          {{ modalError }}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tahun Ajaran</label>
            <select v-model="assignForm.academicYearId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="ta in academicYears" :key="getId(ta)" :value="getId(ta)">
                TA {{ ta.year }}
              </option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Semester</label>
            <select v-model="assignForm.semester" class="w-full rounded-md border-border text-body-sm">
              <option value="ganjil">Ganjil</option>
              <option value="genap">Genap</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas</label>
            <select v-model="assignForm.classId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="cls in classes" :key="getId(cls)" :value="getId(cls)">
                {{ cls.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Hari</label>
            <select v-model="assignForm.day" class="w-full rounded-md border-border text-body-sm">
              <option v-for="d in dayOptions" :key="d.value" :value="d.value">
                {{ d.label }}
              </option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran</label>
            <select v-model="assignForm.subjectId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="sbj in subjects" :key="getId(sbj)" :value="getId(sbj)">
                {{ sbj.name }} {{ sbj.code ? `(${sbj.code})` : '' }}
              </option>
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="block font-label text-label-sm text-text-secondary mb-1">Guru Pengampu</label>
            <select v-model="assignForm.teacherId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="t in teachers" :key="getId(t)" :value="getId(t)">
                {{ t.name }} {{ t.nip ? `(${t.nip})` : '' }}
              </option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jam Mulai</label>
            <input v-model="assignForm.startTime" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jam Selesai</label>
            <input v-model="assignForm.endTime" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
          <div class="flex items-center gap-2">
            <button
              v-if="editingId"
              type="button"
              class="px-3 py-1.5 rounded-md border border-border font-label text-label-sm cursor-pointer"
              @click="duplicateCurrentToNextDay"
            >
              Duplikat
            </button>
            <button
              v-if="editingId"
              type="button"
              :disabled="saving"
              class="px-3 py-1.5 rounded-md border border-error text-error font-label text-label-sm cursor-pointer disabled:opacity-50"
              @click="handleDelete(editingId)"
            >
              Hapus
            </button>
          </div>
          <button
            type="button"
            :disabled="saving"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
            @click="submitAssign"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan Jadwal' }}
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: BULK COPY -->
    <div
      v-if="activeModal === 'bulk'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="activeModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-lg text-text-primary">Salin Jadwal Antar Kelas</h2>
          <button type="button" class="p-1 text-text-secondary cursor-pointer" @click="activeModal = null">
            <X class="w-5 h-5" />
          </button>
        </div>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Sumber</label>
            <select v-model="bulkForm.sourceClassId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="cls in classes" :key="getId(cls)" :value="getId(cls)">
                {{ cls.name }}
              </option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label>
            <select v-model="bulkForm.targetClassId" class="w-full rounded-md border-border text-body-sm">
              <option v-for="cls in classes" :key="getId(cls)" :value="getId(cls)">
                {{ cls.name }}
              </option>
            </select>
          </div>
          <p v-if="bulkProgress.summary" class="text-body-sm text-text-secondary bg-surface-subtle p-2.5 rounded-md border border-border">
            {{ bulkProgress.summary }}
          </p>
        </div>
        <div class="flex justify-end gap-2">
          <button
            type="button"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
            @click="activeModal = null"
          >
            Tutup
          </button>
          <button
            type="button"
            :disabled="bulkProgress.running"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
            @click="submitBulkCopy"
          >
            {{ bulkProgress.running ? 'Menyalin...' : 'Salin Jadwal' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>
