<template>
  <div class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Input &amp; Rekap Absensi{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">Presensi harian massal kelas perwalian</p>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2 shrink-0">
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
          @click="saveAbsensi"
          class="px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
        >
          <Save class="w-4 h-4" />
          <span>{{ saving ? 'Menyimpan...' : 'Simpan Absensi' }}</span>
        </button>
      </div>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.</p>
    </div>

    <template v-else>
      <section class="grid grid-cols-1 lg:grid-cols-4 gap-gutter-md">
        <div class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <label class="flex-1 flex flex-col gap-1">
            <span class="font-label text-label-sm text-text-secondary">Tanggal Presensi</span>
            <input v-model="selectedDate" @change="loadExisting" type="date" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3" />
          </label>
          <div class="flex-1 p-2.5 rounded-lg bg-surface-subtle border border-border flex flex-col">
            <span class="font-label text-label-sm text-text-secondary">Kelas</span>
            <span class="font-headline text-title-md text-text-primary">{{ homeroomClass?.name || '-' }}</span>
          </div>
        </div>
        <article class="bg-success-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-success-soft">Hadir</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ counts.hadir }} / {{ students.length }} Siswa
          </span>
        </article>
        <article class="bg-warning-soft border border-border rounded-xl p-gutter-md flex flex-col justify-center">
          <span class="font-label text-label-sm text-on-warning-soft">Sakit / Izin / Alpa</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ counts.sakit }} S • {{ counts.izin }} I • {{ counts.alpa }} A
          </span>
        </article>
      </section>

      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Lembar Input Presensi Siswa</h2>
            <p class="font-body text-body-sm text-text-secondary">Klik status kehadiran untuk setiap siswa lalu simpan.</p>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-surface-subtle border border-border font-mono text-mono-sm text-on-surface-subtle">
            {{ selectedDate }}
          </span>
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
              <tr
                v-for="(s, idx) in students"
                :key="s.id"
                class="hover:bg-surface-subtle/50"
                :class="s.status !== 'hadir' ? 'bg-primary-soft/20' : ''"
              >
                <td class="py-3 px-4 tabular-nums text-text-secondary">{{ idx + 1 }}</td>
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ s.nisn }}</td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ s.name }}</td>
                <td class="py-3 px-4">
                  <div class="flex flex-wrap gap-1.5">
                    <button
                      v-for="opt in statusOptions"
                      :key="opt.code"
                      type="button"
                      @click="s.status = opt.code"
                      class="px-2.5 py-1 rounded-md border font-label text-label-sm cursor-pointer transition-colors"
                      :class="s.status === opt.code ? opt.activeClass : 'border-border bg-surface text-text-secondary hover:bg-surface-subtle'"
                    >
                      {{ opt.label }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-body-sm text-text-secondary">Belum ada siswa di kelas perwalian.</div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue'
import { CheckCheck, Save } from 'lucide-vue-next'
import { getTeacherClassStudents } from '../../services/api/guru'
import { getAttendances, createAttendance } from '../../services/api/attendance'

const ui = inject('guruUI')
const ctx = inject('guruContext')

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const homeroomClass = computed(() => ctx.homeroomClass.value)
const selectedDate = ref(todayIso())
const students = ref([])
const loading = ref(true)
const saving = ref(false)
const error = ref('')

const statusOptions = [
  { code: 'hadir', label: 'Hadir', activeClass: 'bg-success-soft text-on-success-soft border-success' },
  { code: 'sakit', label: 'Sakit', activeClass: 'bg-warning-soft text-on-warning-soft border-warning' },
  { code: 'izin', label: 'Izin', activeClass: 'bg-primary-soft text-on-primary-soft border-primary' },
  { code: 'alpa', label: 'Alpa', activeClass: 'bg-red-50 text-error border-error' },
]

const counts = computed(() => {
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

async function loadExisting() {
  if (!homeroomClass.value?.id || !selectedDate.value) return
  try {
    const res = await getAttendances({ classId: homeroomClass.value.id, date: selectedDate.value, limit: 100 })
    const list = Array.isArray(res) ? res : res?.data || []
    const map = new Map(list.map((r) => [r.studentId || r.student?.id, r.status]))
    students.value.forEach((s) => {
      s.status = map.has(s.id) ? map.get(s.id) : 'hadir'
    })
  } catch {
    // ignore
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
    students.value = list.map((s) => ({
      id: s.id || s.studentId || s.student?.id,
      nisn: s.nisn || s.student?.nisn || '-',
      name: s.name || s.student?.name || '-',
      status: 'hadir',
    }))
    await loadExisting()
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa.'
  } finally {
    loading.value = false
  }
}

async function saveAbsensi() {
  if (!homeroomClass.value?.id || students.value.length === 0) return
  saving.value = true
  try {
    await createAttendance({
      classId: homeroomClass.value.id,
      date: selectedDate.value,
      records: students.value.map((s) => ({ studentId: s.id, status: s.status })),
    })
    ui.showToast(`Absensi harian ${homeroomClass.value.name} (${selectedDate.value}) berhasil disimpan.`)
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan absensi.')
  } finally {
    saving.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  (id) => loadStudents(id),
  { immediate: true }
)
</script>
