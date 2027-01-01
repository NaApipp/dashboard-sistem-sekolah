<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h3 class="text-headline-md font-display">Absensi Harian & Rekap Wali Kelas</h3>
        <p class="text-body-sm text-text-secondary mt-1">Kelola absensi harian kelas (Sumber resmi E-Rapor & Arsip TU) sesuai aturan bisnis.</p>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">POST /attendances</span>
      </div>
    </div>

    <!-- Filter & Status Indikator -->
    <div class="bg-surface p-6 rounded-xl border border-border space-y-4 shadow-sm">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-label-sm font-label text-text-secondary mb-1">Pilih Kelas</label>
          <select v-model="selectedClassId" @change="handleClassChange" class="w-full px-3 py-2 bg-surface-subtle border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
            <option v-for="cls in classOptions" :value="cls.id" :key="cls.id">{{ cls.name || cls.className || `Kelas ${cls.id}` }}</option>
            <option v-if="classOptions.length === 0" value="">Tidak ada kelas tersedia</option>
          </select>
        </div>
        <div>
          <label class="block text-label-sm font-label text-text-secondary mb-1">Tanggal Absensi</label>
          <input type="date" v-model="selectedDate" @change="loadClassAttendance" class="w-full px-3 py-2 bg-surface-subtle border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div class="flex items-end">
          <div class="w-full p-2 bg-surface-subtle border border-border rounded-lg flex items-center justify-between">
            <span class="text-label-sm text-text-secondary">Status Input Hari Ini:</span>
            <span :class="['px-2 py-0.5 rounded-full text-xs font-semibold', isAttendanceSubmitted ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft']">
              {{ isAttendanceSubmitted ? 'Sudah Disimpan' : 'Belum Diinput' }}
            </span>
          </div>
        </div>
      </div>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { getAttendances, createAttendance } from '../../services/api/attendance'
import { getTeacherClasses, getTeacherClassStudents } from '../../services/api/guru'

const loading = ref(true)
const error = ref('')
const successMessage = ref('')
const saving = ref(false)

const classOptions = ref([])
const selectedClassId = ref('')
const selectedDate = ref(todayIso())
const students = ref([])
const attendanceMap = reactive({})
const existingAttendances = ref([])

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function extractList(res) {
  return Array.isArray(res) ? res : res?.data || res?.items || []
}

const isAttendanceSubmitted = computed(() => {
  return existingAttendances.value.length > 0
})

function getStatusClass(status) {
  switch (status) {
    case 'hadir': return 'bg-success-soft text-on-success-soft'
    case 'sakit': return 'bg-warning-soft text-on-warning-soft'
    case 'izin': return 'bg-info-soft text-on-info-soft'
    case 'alpa': return 'bg-error-soft text-on-error-soft'
    default: return 'bg-surface-subtle text-text-secondary'
  }
}

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const clsRes = await getTeacherClasses().catch(() => [])
    classOptions.value = extractList(clsRes)
    if (classOptions.value.length > 0 && !selectedClassId.value) {
      selectedClassId.value = classOptions.value[0].id
    }
    if (selectedClassId.value) {
      await loadClassAttendance()
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat data kelas.'
  } finally {
    loading.value = false
  }
}

async function handleClassChange() {
  await loadClassAttendance()
}

async function loadClassAttendance() {
  if (!selectedClassId.value) return
  loading.value = true
  error.value = ''
  successMessage.value = ''
  try {
    const [studRes, attRes] = await Promise.all([
      getTeacherClassStudents(selectedClassId.value),
      getAttendances({ classId: selectedClassId.value, date: selectedDate.value, limit: 200 }).catch(() => [])
    ])
    
    students.value = extractList(studRes)
    existingAttendances.value = extractList(attRes)

    const attDict = {}
    existingAttendances.value.forEach(item => {
      const sId = item.studentId || item.id
      if (sId) {
        attDict[sId] = {
          status: item.status ? item.status.toLowerCase() : 'hadir',
          notes: item.notes || ''
        }
      }
    })

    students.value.forEach(s => {
      const sId = s.id || s.studentId
      if (sId) {
        if (attDict[sId]) {
          attendanceMap[sId] = { ...attDict[sId] }
        } else {
          attendanceMap[sId] = { status: 'hadir', notes: '' }
        }
      }
    })
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa atau absensi kelas.'
  } finally {
    loading.value = false
  }
}

function setAllStatus(status) {
  students.value.forEach(s => {
    const sId = s.id || s.studentId
    if (sId && attendanceMap[sId]) {
      attendanceMap[sId].status = status
    }
  })
}

/**
 * Validasi bisnis waktu izin & keterangan:
 * - Status 'izin' atau 'sakit' wajib menyertakan keterangan/alasan.
 * - Sesuai aturan: Prioritas status harian A > S > I > H.
 */
async function submitAttendance() {
  if (!selectedClassId.value) {
    error.value = 'Silakan pilih kelas terlebih dahulu.'
    return
  }

  for (const s of students.value) {
    const sId = s.id || s.studentId
    const record = attendanceMap[sId]
    if (record && (record.status === 'izin' || record.status === 'sakit')) {
      if (!record.notes || !record.notes.trim()) {
        error.value = `Validasi Gagal: Siswa "${s.name || s.fullName || sId}" berstatus ${record.status.toUpperCase()} wajib menyertakan keterangan/alasan pada kolom catatan.`
        return
      }
    }
  }

  saving.value = true
  error.value = ''
  successMessage.value = ''

  try {
    const records = students.map(s => {
      const sId = s.id || s.studentId
      const rec = attendanceMap[sId] || { status: 'hadir', notes: '' }
      return {
        studentId: sId,
        status: rec.status,
        notes: rec.notes || ''
      }
    })

    await createAttendance({
      classId: selectedClassId.value,
      date: selectedDate.value,
      records
    })

    successMessage.value = 'Absensi harian kelas berhasil disimpan dan disinkronkan ke E-Rapor!'
    await loadClassAttendance()
  } catch (err) {
    error.value = err.message || 'Gagal mencatat absensi harian.'
  } finally {
    saving.value = false
  }
}

onMounted(loadData)
</script>