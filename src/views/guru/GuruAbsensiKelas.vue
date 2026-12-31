<template>
  <div class="space-y-6">
<div class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Absensi Kelas &amp; Jurnal Singkat</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Input presensi massal harian (khusus kelas perwalian Anda) dan catat jurnal KBM
        </p>
      </div>
      <div v-if="isSelectedHomeroom" class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          @click="markAllPresent"
          class="px-3 py-2 rounded-md bg-success-soft hover:bg-green-200 text-on-success-soft font-label text-label-sm cursor-pointer flex items-center gap-1.5"
        >
          <CheckCheck class="w-4 h-4" />
          <span>Tandai Semua Hadir</span>
        </button>
        <button
          type="button"
          :disabled="saving || students.length === 0"
          @click="saveAttendance"
          class="px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
        >
          <Save class="w-4 h-4" />
          <span>{{ saving ? 'Menyimpan...' : 'Simpan Absensi' }}</span>
        </button>
      </div>
    </div>

    <!-- Pilih Kelas & Tanggal -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center gap-2">
        <span class="font-label text-label-sm text-text-secondary mr-1">Kelas:</span>
        <button
          v-for="cls in classOptions"
          :key="cls.id"
          type="button"
          @click="selectedClassId = cls.id; loadClassData()"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
          :class="
            selectedClassId === cls.id
              ? 'bg-primary text-on-primary'
              : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'
          "
        >
          {{ cls.name }}{{ cls.id === homeroomClassId ? ' (Wali)' : '' }}
        </button>
        <span v-if="classOptions.length === 0" class="text-body-sm text-text-muted">Belum ada kelas terdaftar.</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-border">
        <label class="flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Tanggal Pertemuan</span>
          <input
            v-model="selectedDate"
            @change="loadExistingAttendances"
            type="date"
            class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"
          />
        </label>
        <div class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-surface-subtle">Kelas Aktif</span>
          <span class="font-headline text-title-md text-text-primary truncate">{{ selectedClass?.name || '-' }}</span>
        </div>
        <div class="p-3 rounded-lg bg-success-soft border border-border flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-success-soft">Hadir</span>
          <span class="font-headline text-title-lg text-text-primary tabular-nums">
            {{ statusCounts.hadir }} / {{ students.length }} Siswa
          </span>
        </div>
        <div class="p-3 rounded-lg bg-warning-soft border border-border flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-warning-soft">Tidak Hadir</span>
          <span class="font-headline text-title-lg text-text-primary tabular-nums">
            {{ statusCounts.sakit }} S • {{ statusCounts.izin }} I • {{ statusCounts.alpa }} A
          </span>
        </div>
      </div>
    </section>

    <!-- Notice if not homeroom -->
    <div
      v-if="selectedClassId && !isSelectedHomeroom"
      class="p-4 bg-warning-soft/70 border border-warning/30 rounded-xl flex items-start gap-3"
    >
      <Info class="w-5 h-5 text-warning shrink-0 mt-0.5" />
      <p class="font-body text-body-sm text-on-warning-soft">
        Pada API backend, input/koreksi absensi hanya diizinkan untuk <strong>Wali Kelas</strong> dari kelas tersebut (atau Admin Sekolah). Anda tetap dapat mencatat jurnal mengajar untuk jadwal Anda di bawah.
      </p>
    </div>

    <!-- Jurnal Mengajar Singkat -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <BookOpenCheck class="w-4 h-4 text-primary" />
          <h2 class="font-headline text-title-md text-text-primary">Catat Jurnal Mengajar Singkat</h2>
        </div>
        <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
          POST /journals
        </span>
      </div>
      <form @submit.prevent="submitQuickJournal" class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <label class="md:col-span-4 flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Jadwal Sesi Anda</span>
          <select v-model="journal.scheduleId" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
            <option value="">Pilih jadwal...</option>
            <option v-for="sch in matchingSchedules" :key="sch.id" :value="sch.id">
              {{ sch.day }} {{ sch.startTime }}–{{ sch.endTime }} • {{ sch.class?.name }} ({{ sch.subject?.name }})
            </option>
          </select>
        </label>
        <label class="md:col-span-4 flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Topik / Materi</span>
          <input v-model="journal.topic" type="text" required placeholder="Contoh: Persamaan Trigonometri" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3" />
        </label>
        <label class="md:col-span-3 flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Catatan</span>
          <input v-model="journal.notes" type="text" placeholder="Opsional..." class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3" />
        </label>
        <div class="md:col-span-1">
          <button
            type="submit"
            :disabled="journalSaving || !journal.scheduleId"
            class="w-full px-3 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
          >
            {{ journalSaving ? '...' : 'Simpan' }}
          </button>
        </div>
      </form>
    </section>

    <!-- Tabel Presensi -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-headline text-title-lg text-text-primary">Daftar Hadir Siswa — {{ selectedClass?.name || '-' }}</h2>
        <span class="font-mono text-mono-sm text-text-secondary">{{ students.length }} Siswa</span>
      </div>

      <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary">Memuat daftar siswa...</div>
      <div v-else-if="error" class="p-6 text-body-sm text-error">{{ error }}</div>
      <div v-else-if="students.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="py-3 px-4 w-12">No</th>
              <th class="py-3 px-4">NISN</th>
              <th class="py-3 px-4">Nama Siswa</th>
              <th class="py-3 px-4">Status Kehadiran</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="(s, idx) in students" :key="s.id" class="hover:bg-surface-subtle/50">
              <td class="py-3 px-4 tabular-nums text-text-secondary">{{ idx + 1 }}</td>
              <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ s.nisn || '-' }}</td>
              <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ s.name || '-' }}</td>
              <td class="py-3 px-4">
                <div class="inline-flex rounded-md border border-border bg-surface-subtle p-0.5 gap-1">
                  <button
                    v-for="opt in statusOptions"
                    :key="opt.code"
                    type="button"
                    :disabled="!isSelectedHomeroom"
                    @click="s.status = opt.code"
                    class="px-2.5 py-1 rounded font-label text-label-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    :class="s.status === opt.code ? opt.activeClass : 'text-on-surface-subtle hover:bg-surface'"
                  >
                    {{ opt.label }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-body-sm text-text-secondary">
        Tidak ada siswa terdaftar di kelas ini.
      </div>
    </section>
  </div>
</template>
<script setup>
import { ref, reactive, computed, inject, watch, onMounted } from 'vue'
import { CheckCheck, Save, BookOpenCheck, Info } from 'lucide-vue-next'
import { getTeacherClasses, getTeacherClassStudents } from '../../services/api/guru'
import { getAttendances, createAttendance } from '../../services/api/attendance'
import { createJournal } from '../../services/api/journal'

const ui = inject('guruUI')
const ctx = inject('guruContext')

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const classOptions = ref([])
const selectedClassId = ref('')
const selectedDate = ref(todayIso())
const students = ref([])
const loading = ref(true)
const saving = ref(false)
const journalSaving = ref(false)
const error = ref('')

const journal = reactive({
  scheduleId: '',
  topic: '',
  notes: '',
})

const homeroomClassId = computed(() => ctx.homeroomClass.value?.id || '')
const selectedClass = computed(() => classOptions.value.find((c) => c.id === selectedClassId.value) || null)
const isSelectedHomeroom = computed(() => !!(homeroomClassId.value && selectedClassId.value === homeroomClassId.value))

const matchingSchedules = computed(() => {
  const all = ctx.schedules.value || []
  const filtered = all.filter((s) => (s.classId || s.class?.id) === selectedClassId.value)
  return filtered.length > 0 ? filtered : all
})

const statusOptions = [
  { code: 'hadir', label: 'Hadir', activeClass: 'bg-success text-on-primary' },
  { code: 'sakit', label: 'Sakit', activeClass: 'bg-warning text-on-primary' },
  { code: 'izin', label: 'Izin', activeClass: 'bg-primary text-on-primary' },
  { code: 'alpa', label: 'Alpa', activeClass: 'bg-error text-on-primary' },
]

const statusCounts = computed(() => {
  const c = { hadir: 0, sakit: 0, izin: 0, alpa: 0 }
  students.value.forEach((s) => {
    if (s.status in c) c[s.status] += 1
  })
  return c
})

function markAllPresent() {
  students.value.forEach((s) => {
    s.status = 'hadir'
  })
  ui.showToast('Semua siswa ditandai Hadir.')
}

async function loadExistingAttendances() {
  if (!selectedClassId.value || !selectedDate.value || !isSelectedHomeroom.value) return
  try {
    const res = await getAttendances({ classId: selectedClassId.value, date: selectedDate.value, limit: 100 })
    const list = Array.isArray(res) ? res : res?.data || []
    const map = new Map(list.map((r) => [r.studentId || r.student?.id, r.status]))
    students.value.forEach((s) => {
      if (map.has(s.id)) s.status = map.get(s.id)
    })
  } catch {
    // ignore if none
  }
}

async function loadClassData() {
  if (!selectedClassId.value) {
    students.value = []
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const res = await getTeacherClassStudents(selectedClassId.value)
    const list = Array.isArray(res) ? res : res?.data || []
    students.value = list.map((s) => ({
      id: s.id || s.studentId || s.student?.id,
      nisn: s.nisn || s.student?.nisn || '-',
      name: s.name || s.student?.name || '-',
      status: 'hadir',
    }))
    if (matchingSchedules.value.length > 0 && !journal.scheduleId) {
      journal.scheduleId = matchingSchedules.value[0].id
    }
    await loadExistingAttendances()
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa kelas.'
  } finally {
    loading.value = false
  }
}

async function saveAttendance() {
  if (!selectedClassId.value || students.value.length === 0) return
  saving.value = true
  try {
    await createAttendance({
      classId: selectedClassId.value,
      date: selectedDate.value,
      records: students.value.map((s) => ({ studentId: s.id, status: s.status })),
    })
    ui.showToast(`Absensi ${selectedClass.value?.name || ''} (${selectedDate.value}) berhasil disimpan.`)
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan absensi.')
  } finally {
    saving.value = false
  }
}

async function submitQuickJournal() {
  if (!journal.scheduleId || !journal.topic.trim()) return
  journalSaving.value = true
  try {
    await createJournal({
      scheduleId: journal.scheduleId,
      date: selectedDate.value,
      topic: journal.topic.trim(),
      notes: journal.notes.trim() || undefined,
    })
    journal.topic = ''
    journal.notes = ''
    ui.showToast('Jurnal mengajar berhasil disimpan.')
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan jurnal.')
  } finally {
    journalSaving.value = false
  }
}

async function init() {
  loading.value = true
  try {
    const res = await getTeacherClasses()
    classOptions.value = Array.isArray(res) ? res : res?.data || []
    selectedClassId.value = homeroomClassId.value && classOptions.value.some((c) => c.id === homeroomClassId.value)
      ? homeroomClassId.value
      : classOptions.value[0]?.id || ''
    await loadClassData()
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar kelas.'
    loading.value = false
  }
}

watch(matchingSchedules, (list) => {
  if (list.length > 0 && !list.some((s) => s.id === journal.scheduleId)) {
    journal.scheduleId = list[0].id
  }
})

onMounted(init)
</script>
