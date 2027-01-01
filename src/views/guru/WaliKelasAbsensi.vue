<template>
  <div class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Rekap Absensi Kelas{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Rekap presensi dari guru mata pelajaran dan validasi pengajuan izin siswa kelas perwalian.
        </p>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          :disabled="loading"
          @click="loadExisting"
          class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
        >
          <RefreshCw class="w-4 h-4" />
          <span>Muat Ulang</span>
        </button>
      </div>
    </div>

    <div
      v-if="!ctx.contextLoading.value && !homeroomClass"
      class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center"
    >
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">
        Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.
      </p>
    </div>

    <template v-else>
      <!-- Filter & Ringkasan -->
      <section class="grid grid-cols-1 lg:grid-cols-4 gap-gutter-md">
        <div class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <label class="flex-1 flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Tanggal Presensi</span>
            <input
              v-model="selectedDate"
              @change="loadExisting"
              type="date"
              class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"
            />
          </label>
          <label v-if="subjectFilterOptions.length > 0" class="flex-1 flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Filter Mata Pelajaran</span>
            <select
              v-model="selectedSubjectFilter"
              class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"
            >
              <option value="">Semua Mapel</option>
              <option v-for="subj in subjectFilterOptions" :key="subj" :value="subj">
                {{ subj }}
              </option>
            </select>
          </label>
          <div v-else class="flex-1 p-2.5 rounded-lg bg-surface-subtle border border-border flex flex-col">
            <span class="font-label text-label-sm text-text-secondary">Kelas</span>
            <span class="font-headline text-title-md text-text-primary">{{ homeroomClass?.name || '-' }}</span>
          </div>
        </div>

        <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-success-soft">Hadir (Terkirim ke TU)</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ counts.hadir }} / {{ filteredRecords.length }} Siswa
          </span>
        </article>

        <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-warning-soft">Sakit / Izin / Alpa</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ counts.sakit }} S • {{ counts.izin }} I • {{ counts.alpa }} A
          </span>
        </article>
      </section>

      <!-- Bagian Khusus Validasi Izin (Hanya tampil jika ada siswa berstatus izin) -->
      <section
        v-if="izinRecords.length > 0"
        class="bg-surface border border-primary/40 rounded-xl shadow-sm overflow-hidden"
      >
        <div class="p-gutter-md md:px-gutter-lg bg-primary-soft/50 border-b border-primary/20 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Validasi Pengajuan Izin ({{ izinRecords.length }})
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Periksa keterangan alasan izin dari guru mapel. Validasi jika sesuai atau koreksi status jika tidak valid.
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm">
            Perlu Tindak Lanjut Wali Kelas
          </span>
        </div>

        <div class="divide-y divide-border">
          <div
            v-for="rec in izinRecords"
            :key="rec.recordKey"
            class="p-gutter-md md:px-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-headline text-title-md text-text-primary">{{ rec.studentName }}</span>
                <span class="font-mono text-mono-sm text-text-secondary">({{ rec.nisn }})</span>
                <span
                  v-if="rec.subjectName"
                  class="px-2 py-0.5 rounded-full bg-surface-subtle border border-border font-label text-label-sm text-text-secondary"
                >
                  {{ rec.subjectName }}
                </span>
                <span
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                  :class="
                    validatedIds.has(rec.attendanceId || rec.recordKey)
                      ? 'bg-success-soft text-on-success-soft'
                      : 'bg-info-soft text-on-info-soft'
                  "
                >
                  {{ validatedIds.has(rec.attendanceId || rec.recordKey) ? 'Izin Tervalidasi' : 'Menunggu Validasi' }}
                </span>
              </div>
              <p class="font-body text-body-sm text-text-primary bg-surface-subtle/80 border border-border rounded-lg px-3 py-2">
                <strong class="text-text-secondary font-label">Alasan izin:</strong>
                {{ rec.note || 'Tidak ada keterangan tertulis.' }}
              </p>
              <p v-if="rec.teacherName" class="text-xs text-text-secondary">
                Dikirim oleh: {{ rec.teacherName }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                :disabled="actionLoadingId === rec.recordKey || !rec.attendanceId"
                @click="validateIzin(rec)"
                class="px-3.5 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50 transition-colors"
              >
                {{
                  actionLoadingId === rec.recordKey
                    ? 'Memproses...'
                    : validatedIds.has(rec.attendanceId || rec.recordKey)
                      ? 'Validasi Ulang'
                      : 'Validasi Izin'
                }}
              </button>

              <select
                v-model="correctionMap[rec.recordKey]"
                aria-label="Koreksi status"
                class="rounded-lg border border-border bg-background font-label text-label-sm py-2 px-2.5 text-text-primary"
              >
                <option value="">Koreksi status...</option>
                <option value="hadir">Ubah ke Hadir</option>
                <option value="sakit">Ubah ke Sakit</option>
                <option value="alpa">Ubah ke Alpa</option>
              </select>

              <button
                v-if="correctionMap[rec.recordKey]"
                type="button"
                :disabled="actionLoadingId === rec.recordKey || !rec.attendanceId"
                @click="applyCorrection(rec)"
                class="px-3 py-2 rounded-lg border border-error/40 bg-error-soft hover:bg-red-100 text-error font-label text-label-sm cursor-pointer disabled:opacity-50 transition-colors"
              >
                Terapkan Koreksi
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Tabel Rekap Absensi Kelas (Read-Only untuk H/S/A -> Terkirim ke TU) -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Rekap Presensi Harian / Mapel</h2>
            <p class="font-body text-body-sm text-text-secondary">
              Status Hadir, Sakit, dan Alpa otomatis <strong>Terkirim ke TU</strong> (read-only).
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-surface-subtle border border-border font-mono text-mono-sm text-on-surface-subtle">
            {{ selectedDate }}
          </span>
        </div>

        <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary">
          Memuat rekap absensi kelas...
        </div>
        <div v-else-if="error" class="p-6 text-body-sm text-error">{{ error }}</div>
        <div v-else-if="filteredRecords.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4 w-12">No</th>
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Siswa</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4">Keterangan</th>
                <th class="py-3 px-4">Alur / Status Kirim</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr
                v-for="(r, idx) in filteredRecords"
                :key="r.recordKey"
                class="hover:bg-surface-subtle/50"
                :class="r.status === 'izin' ? 'bg-primary-soft/25' : ''"
              >
                <td class="py-3 px-4 tabular-nums text-text-secondary">{{ idx + 1 }}</td>
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ r.nisn }}</td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ r.studentName }}</td>
                <td class="py-3 px-4">
                  <span
                    class="inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm capitalize"
                    :class="statusBadgeClass(r.status)"
                  >
                    {{ r.status }}
                  </span>
                </td>
                <td class="py-3 px-4 text-text-secondary max-w-[260px]">
                  <span v-if="r.note">{{ r.note }}</span>
                  <span v-else class="text-text-muted">-</span>
                </td>
                <td class="py-3 px-4">
                  <span
                    v-if="r.status === 'izin'"
                    class="inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-sm"
                    :class="
                      validatedIds.has(r.attendanceId || r.recordKey)
                        ? 'bg-success-soft text-on-success-soft'
                        : 'bg-info-soft text-on-info-soft'
                    "
                  >
                    {{
                      validatedIds.has(r.attendanceId || r.recordKey)
                        ? 'Izin Tervalidasi'
                        : 'Menunggu Validasi Wali Kelas'
                    }}
                  </span>
                  <span
                    v-else
                    class="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-subtle border border-border text-text-secondary font-label text-label-sm"
                  >
                    Terkirim ke TU
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-body-sm text-text-secondary">
          Belum ada data absensi masuk dari guru mapel pada tanggal {{ selectedDate }}.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch } from 'vue'
import { RefreshCw } from 'lucide-vue-next'
import { getTeacherClassStudents } from '../../services/api/guru'
import { getAttendances, updateAttendance } from '../../services/api/attendance'

const ui = inject('guruUI')
const ctx = inject('guruContext')

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const homeroomClass = computed(() => ctx.homeroomClass.value)
const selectedDate = ref(todayIso())
const selectedSubjectFilter = ref('')
const studentLookup = ref(new Map())
const rawRecords = ref([])
const loading = ref(true)
const error = ref('')
const actionLoadingId = ref('')
const validatedIds = ref(new Set())
const correctionMap = reactive({})

function statusBadgeClass(status) {
  switch (status) {
    case 'hadir': return 'bg-success-soft text-on-success-soft'
    case 'sakit': return 'bg-warning-soft text-on-warning-soft'
    case 'izin': return 'bg-info-soft text-on-info-soft'
    case 'alpa': return 'bg-red-50 text-error'
    default: return 'bg-surface-subtle text-text-secondary'
  }
}

const normalizedRecords = computed(() =>
  rawRecords.value.map((item, idx) => {
    const sId = item.studentId || item.student?.id || ''
    const fallback = studentLookup.value.get(String(sId)) || {}
    const status = String(item.status || 'hadir').toLowerCase()
    const attendanceId = item.id || item._id || ''
    return {
      recordKey: attendanceId || `${sId}-${idx}`,
      attendanceId,
      studentId: sId,
      nisn: item.student?.nisn || fallback.nisn || '-',
      studentName: item.student?.name || item.studentName || fallback.name || '-',
      status,
      note: item.note || item.notes || '',
      subjectName: item.subject?.name || item.subjectName || item.schedule?.subject?.name || '',
      teacherName: item.teacher?.name || item.teacherName || item.schedule?.teacher?.name || '',
    }
  })
)

const subjectFilterOptions = computed(() => {
  const set = new Set()
  normalizedRecords.value.forEach((r) => {
    if (r.subjectName) set.add(r.subjectName)
  })
  return [...set].sort()
})

const filteredRecords = computed(() => {
  if (!selectedSubjectFilter.value) return normalizedRecords.value
  return normalizedRecords.value.filter((r) => r.subjectName === selectedSubjectFilter.value)
})

const izinRecords = computed(() => filteredRecords.value.filter((r) => r.status === 'izin'))

const counts = computed(() => {
  const c = { hadir: 0, sakit: 0, izin: 0, alpa: 0 }
  filteredRecords.value.forEach((r) => {
    if (r.status in c) c[r.status] += 1
  })
  return c
})

async function loadExisting() {
  if (!homeroomClass.value?.id || !selectedDate.value) return
  loading.value = true
  error.value = ''
  try {
    const res = await getAttendances({
      classId: homeroomClass.value.id,
      date: selectedDate.value,
      limit: 100,
    })
    const list = Array.isArray(res) ? res : res?.data || res?.items || []
    rawRecords.value = list
  } catch (err) {
    error.value = err?.message || 'Gagal memuat rekap absensi kelas.'
  } finally {
    loading.value = false
  }
}

async function loadStudents(classId) {
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const res = await getTeacherClassStudents(classId)
    const list = Array.isArray(res) ? res : res?.data || []
    const map = new Map()
    list.forEach((s) => {
      const id = String(s.id || s.studentId || s.student?.id || '')
      if (id) {
        map.set(id, {
          nisn: s.nisn || s.student?.nisn || '-',
          name: s.name || s.student?.name || '-',
        })
      }
    })
    studentLookup.value = map
    await loadExisting()
  } catch (err) {
    error.value = err?.message || 'Gagal memuat daftar siswa kelas.'
    loading.value = false
  }
}

async function validateIzin(rec) {
  if (!rec.attendanceId) {
    ui.showToast('ID data absensi tidak ditemukan untuk divalidasi.')
    return
  }
  actionLoadingId.value = rec.recordKey
  try {
    await updateAttendance(rec.attendanceId, {
      status: 'izin',
      note: rec.note || undefined,
    })
    const next = new Set(validatedIds.value)
    next.add(rec.attendanceId || rec.recordKey)
    validatedIds.value = next
    ui.showToast(`Izin atas nama ${rec.studentName} berhasil divalidasi.`)
    await loadExisting()
  } catch (err) {
    ui.showToast(err?.message || 'Gagal memvalidasi izin siswa.')
  } finally {
    actionLoadingId.value = ''
  }
}

async function applyCorrection(rec) {
  const nextStatus = correctionMap[rec.recordKey]
  if (!nextStatus || !rec.attendanceId) return
  actionLoadingId.value = rec.recordKey
  try {
    await updateAttendance(rec.attendanceId, {
      status: nextStatus,
      note: rec.note || undefined,
    })
    correctionMap[rec.recordKey] = ''
    ui.showToast(`Status ${rec.studentName} dikoreksi menjadi ${nextStatus.toUpperCase()} dan diteruskan ke TU.`)
    await loadExisting()
  } catch (err) {
    ui.showToast(err?.message || 'Gagal mengoreksi status absensi.')
  } finally {
    actionLoadingId.value = ''
  }
}

watch(
  () => homeroomClass.value?.id,
  (id) => loadStudents(id),
  { immediate: true }
)
</script>
