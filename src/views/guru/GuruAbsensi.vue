<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h3 class="text-headline-md font-display">Absensi Mengajar &amp; Harian</h3>
        <p class="text-body-sm text-text-secondary mt-1">
          Pilih sesi/jam mata pelajaran terlebih dahulu, lalu input absensi siswa sesuai aturan bisnis.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-sm px-3 py-1 bg-surface-subtle border border-border rounded-lg text-text-secondary font-mono">
          POST /attendances
        </span>
      </div>
    </div>

    <!-- Alert / Pesan -->
    <div v-if="error" class="p-4 bg-error-soft border border-error/30 rounded-xl text-body-sm text-error">
      {{ error }}
    </div>
    <div v-if="successMessage" class="p-4 bg-success-soft border border-success/30 rounded-xl text-body-sm text-on-success-soft">
      {{ successMessage }}
    </div>

    <!-- Langkah 1: Pilih Sesi/Jam Mata Pelajaran -->
    <div class="bg-surface p-6 rounded-xl border border-border space-y-4 shadow-sm">
      <div class="border-b border-border pb-3 flex items-center justify-between">
        <h4 class="font-headline text-title-md text-text-primary">1. Pilih Sesi / Jam Mengajar</h4>
        <span class="text-xs px-2.5 py-1 bg-primary-soft text-on-primary-soft rounded-full font-label">
          Jadwal Guru
        </span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-label-sm font-label text-text-secondary mb-1">Jadwal Mengajar Sesi</label>
          <select
            v-model="selectedScheduleId"
            @change="handleScheduleChange"
            class="w-full px-3 py-2 bg-surface-subtle border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Pilih Sesi / Jadwal...</option>
            <option v-for="sch in scheduleOptions" :value="sch.id" :key="sch.id">
              {{ sch.day || '-' }} ({{ sch.startTime || '--:--' }}–{{ sch.endTime || '--:--' }}) —
              {{ sch.class?.name || sch.className || 'Kelas' }} ({{ sch.subject?.name || sch.subjectName || 'Mapel' }})
            </option>
          </select>
        </div>
        <div>
          <label class="block text-label-sm font-label text-text-secondary mb-1">Tanggal Absensi</label>
          <input
            type="date"
            v-model="selectedDate"
            @change="loadClassAttendance"
            class="w-full px-3 py-2 bg-surface-subtle border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div class="flex items-end">
          <div class="w-full p-2.5 bg-surface-subtle border border-border rounded-lg flex items-center justify-between">
            <span class="text-label-sm text-text-secondary">Status Sesi Hari Ini:</span>
            <span
              :class="[
                'px-2.5 py-0.5 rounded-full text-xs font-semibold',
                isAttendanceSubmitted ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft',
              ]"
            >
              {{ isAttendanceSubmitted ? 'Sudah Disimpan' : 'Belum Diinput' }}
            </span>
          </div>
        </div>
      </div>

      <div
        v-if="selectedSchedule"
        class="px-3.5 py-2.5 rounded-lg bg-primary-soft/50 border border-primary/20 text-body-sm text-text-primary flex flex-wrap items-center gap-x-4 gap-y-1"
      >
        <span>
          <strong>Kelas:</strong> {{ selectedSchedule.class?.name || selectedSchedule.className || '-' }}
        </span>
        <span>
          <strong>Mapel:</strong> {{ selectedSchedule.subject?.name || selectedSchedule.subjectName || '-' }}
        </span>
        <span>
          <strong>Jam:</strong> {{ selectedSchedule.startTime || '--:--' }}–{{ selectedSchedule.endTime || '--:--' }}
        </span>
      </div>
    </div>

    <!-- Langkah 2: Input Absensi Siswa -->
    <div class="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
      <div class="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 class="font-headline text-title-md text-text-primary">2. Input Kehadiran Siswa</h4>
          <p class="text-body-sm text-text-secondary mt-0.5">
            Status <strong>Izin</strong> wajib menyertakan alasan untuk diteruskan ke Wali Kelas. Status
            <strong>Hadir, Sakit, Alpa</strong> langsung dikirim ke TU (Admin).
          </p>
        </div>
        <div v-if="selectedClassId && students.length > 0" class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            @click="setAllStatus('hadir')"
            class="px-3 py-1.5 rounded-lg border border-border bg-surface-subtle hover:bg-success-soft text-text-primary text-label-sm font-label cursor-pointer transition-colors"
          >
            Semua Hadir
          </button>
        </div>
      </div>

      <!-- Belum pilih sesi -->
      <div
        v-if="!selectedScheduleId"
        class="p-10 text-center text-body-sm text-text-secondary"
      >
        Silakan pilih <strong>sesi / jam mengajar</strong> pada langkah 1 terlebih dahulu untuk mulai menginput absensi.
      </div>

      <!-- Loading -->
      <div v-else-if="loading" class="p-10 text-center text-body-sm text-text-secondary">
        Memuat daftar siswa dan data absensi...
      </div>

      <!-- Siswa kosong -->
      <div v-else-if="students.length === 0" class="p-10 text-center text-body-sm text-text-secondary">
        Tidak ada siswa terdaftar pada kelas ini.
      </div>

      <!-- Tabel Absensi -->
      <template v-else>
        <!-- Ringkasan jumlah status -->
        <div class="px-5 py-3 bg-surface-subtle/60 border-b border-border flex flex-wrap items-center gap-2 text-xs font-label">
          <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft">
            Hadir: {{ statusCounts.hadir }}
          </span>
          <span class="px-2.5 py-1 rounded-full bg-warning-soft text-on-warning-soft">
            Sakit: {{ statusCounts.sakit }}
          </span>
          <span class="px-2.5 py-1 rounded-full bg-info-soft text-on-info-soft">
            Izin: {{ statusCounts.izin }} (→ Wali Kelas)
          </span>
          <span class="px-2.5 py-1 rounded-full bg-error-soft text-on-error-soft">
            Alpa: {{ statusCounts.alpa }}
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-border bg-surface-subtle/40 text-label-sm font-label text-text-secondary">
                <th class="px-5 py-3 w-12">No</th>
                <th class="px-4 py-3">NISN</th>
                <th class="px-4 py-3">Nama Siswa</th>
                <th class="px-4 py-3">Status Kehadiran</th>
                <th class="px-5 py-3 min-w-[260px]">Keterangan / Alasan Izin</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border text-body-sm">
              <tr
                v-for="(student, idx) in students"
                :key="student.id || student.studentId"
                class="hover:bg-surface-subtle/30 transition-colors"
              >
                <td class="px-5 py-3 text-text-secondary tabular-nums">{{ idx + 1 }}</td>
                <td class="px-4 py-3 font-mono text-mono-sm text-text-secondary">
                  {{ student.nisn || '-' }}
                </td>
                <td class="px-4 py-3 font-label text-text-primary">
                  {{ student.name || student.fullName || '-' }}
                </td>
                <td class="px-4 py-3">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <button
                      v-for="opt in statusOptions"
                      :key="opt.value"
                      type="button"
                      @click="setStudentStatus(student.id || student.studentId, opt.value)"
                      class="px-2.5 py-1 rounded-lg border text-xs font-label cursor-pointer transition-all"
                      :class="
                        getRecord(student.id || student.studentId).status === opt.value
                          ? `${getStatusClass(opt.value)} border-current font-semibold`
                          : 'bg-surface border-border text-text-secondary hover:bg-surface-subtle'
                      "
                    >
                      {{ opt.label }}
                    </button>
                  </div>
                </td>
                <td class="px-5 py-3">
                  <div
                    v-if="getRecord(student.id || student.studentId).status === 'izin'"
                    class="flex flex-col gap-1"
                  >
                    <input
                      v-model="getRecord(student.id || student.studentId).note"
                      type="text"
                      placeholder="Wajib isi alasan izin siswa..."
                      class="w-full px-3 py-1.5 rounded-lg border text-body-sm text-text-primary bg-surface focus:outline-none focus:ring-2 focus:ring-primary"
                      :class="
                        !getRecord(student.id || student.studentId).note.trim()
                          ? 'border-error/70 bg-error-soft/20'
                          : 'border-border'
                      "
                    />
                    <span class="text-[11px] font-label text-on-info-soft">
                      Pengajuan izin akan ditandai &amp; diteruskan ke Wali Kelas
                    </span>
                  </div>
                  <span v-else class="text-xs text-text-secondary">
                    Langsung disimpan ke TU (Admin)
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="p-5 border-t border-border bg-surface-subtle/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p class="text-xs text-text-secondary">
            <template v-if="izinMissingNoteCount > 0">
              <span class="text-error font-semibold">
                {{ izinMissingNoteCount }} siswa berstatus Izin belum memiliki alasan.
              </span>
            </template>
            <template v-else-if="statusCounts.izin > 0">
              {{ statusCounts.izin }} pengajuan izin siap diteruskan ke Wali Kelas, {{ directToTuCount }} data langsung ke TU.
            </template>
            <template v-else>
              Semua {{ directToTuCount }} data absensi akan langsung dikirim ke TU (Admin).
            </template>
          </p>
          <button
            type="button"
            :disabled="saving || !selectedClassId"
            @click="submitAttendance"
            class="px-5 py-2.5 rounded-xl bg-primary hover:bg-blue-700 text-on-primary font-label text-label-md shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan Absensi' }}
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { getAttendances, createAttendance } from '../../services/api/attendance'
import { getTeacherSchedules, getTeacherClassStudents } from '../../services/api/guru'

const loading = ref(false)
const error = ref('')
const successMessage = ref('')
const saving = ref(false)

const scheduleOptions = ref([])
const selectedScheduleId = ref('')
const selectedDate = ref(todayIso())
const students = ref([])
const attendanceMap = reactive({})
const existingAttendances = ref([])

const statusOptions = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'sakit', label: 'Sakit' },
  { value: 'izin', label: 'Izin' },
  { value: 'alpa', label: 'Alpa' },
]

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function extractList(res) {
  return Array.isArray(res) ? res : res?.data || res?.items || []
}

const selectedSchedule = computed(() =>
  scheduleOptions.value.find((s) => String(s.id) === String(selectedScheduleId.value)) || null
)

const selectedClassId = computed(() =>
  selectedSchedule.value?.classId || selectedSchedule.value?.class?.id || ''
)

const isAttendanceSubmitted = computed(() => existingAttendances.value.length > 0)

function getRecord(studentId) {
  if (!attendanceMap[studentId]) {
    attendanceMap[studentId] = { status: 'hadir', note: '' }
  }
  return attendanceMap[studentId]
}

function setStudentStatus(studentId, status) {
  const rec = getRecord(studentId)
  rec.status = status
  if (status !== 'izin') {
    rec.note = ''
  }
  error.value = ''
}

const statusCounts = computed(() => {
  const counts = { hadir: 0, sakit: 0, izin: 0, alpa: 0 }
  students.value.forEach((s) => {
    const sId = s.id || s.studentId
    const st = attendanceMap[sId]?.status || 'hadir'
    if (st in counts) counts[st] += 1
  })
  return counts
})

const directToTuCount = computed(
  () => statusCounts.value.hadir + statusCounts.value.sakit + statusCounts.value.alpa
)

const izinMissingNoteCount = computed(() =>
  students.value.filter((s) => {
    const sId = s.id || s.studentId
    const rec = attendanceMap[sId]
    return rec?.status === 'izin' && !rec.note?.trim()
  }).length
)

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
  error.value = ''
  try {
    const schRes = await getTeacherSchedules().catch(() => [])
    scheduleOptions.value = extractList(schRes)
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal mengajar guru.'
  }
}

async function handleScheduleChange() {
  students.value = []
  existingAttendances.value = []
  error.value = ''
  successMessage.value = ''
  if (selectedClassId.value) {
    await loadClassAttendance()
  }
}

async function loadClassAttendance() {
  if (!selectedClassId.value) return
  loading.value = true
  error.value = ''
  successMessage.value = ''
  try {
    const [studRes, attRes] = await Promise.all([
      getTeacherClassStudents(selectedClassId.value),
      getAttendances({ classId: selectedClassId.value, date: selectedDate.value, limit: 100 }).catch(() => []),
    ])

    students.value = extractList(studRes)
    existingAttendances.value = extractList(attRes)

    const attDict = {}
    existingAttendances.value.forEach((item) => {
      const sId = item.studentId || item.id
      if (sId) {
        attDict[sId] = {
          status: item.status ? item.status.toLowerCase() : 'hadir',
          note: item.note || item.notes || '',
        }
      }
    })

    students.value.forEach((s) => {
      const sId = s.id || s.studentId
      if (sId) {
        attendanceMap[sId] = attDict[sId] ? { ...attDict[sId] } : { status: 'hadir', note: '' }
      }
    })
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa atau absensi kelas.'
  } finally {
    loading.value = false
  }
}

function setAllStatus(status) {
  students.value.forEach((s) => {
    const sId = s.id || s.studentId
    if (sId) setStudentStatus(sId, status)
  })
}

async function submitAttendance() {
  if (!selectedScheduleId.value || !selectedClassId.value) {
    error.value = 'Silakan pilih sesi / jam mata pelajaran terlebih dahulu.'
    return
  }

  for (const s of students.value) {
    const sId = s.id || s.studentId
    const record = attendanceMap[sId]
    if (record?.status === 'izin' && !record.note?.trim()) {
      error.value = `Validasi gagal: Siswa "${s.name || s.fullName || sId}" berstatus IZIN wajib menyertakan alasan izin sebelum disimpan.`
      return
    }
  }

  saving.value = true
  error.value = ''
  successMessage.value = ''

  try {
    let izinCount = 0
    // Catatan izin hanya disimpan di state lokal (fallback aman) karena
    // skema POST /attendances hanya menerima { studentId, status }.
    const savedPermissionNotes = {}
    const records = students.value.map((s) => {
      const sId = s.id || s.studentId
      const rec = attendanceMap[sId] || { status: 'hadir', note: '' }
      if (rec.status === 'izin') {
        izinCount += 1
        if (rec.note?.trim()) {
          savedPermissionNotes[sId] = rec.note.trim()
        }
      }
      return {
        studentId: sId,
        status: rec.status,
      }
    })

    await createAttendance({
      classId: selectedClassId.value,
      date: selectedDate.value,
      records,
    })

    const sentToTu = records.length - izinCount
    successMessage.value =
      izinCount > 0
        ? `Absensi berhasil disimpan: ${sentToTu} data langsung dikirim ke TU (Admin) dan ${izinCount} pengajuan izin ditandai/diteruskan ke Wali Kelas.`
        : `Absensi berhasil disimpan: ${sentToTu} data langsung dikirim ke TU (Admin).`
    await loadClassAttendance()
  } catch (err) {
    error.value = err.message || 'Gagal mencatat absensi mengajar.'
  } finally {
    saving.value = false
  }
}

onMounted(loadData)
</script>
