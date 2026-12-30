<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Input Nilai Mata Pelajaran</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Simpan nilai Tugas, UTS, UAS lalu kirim nilai akhir &amp; deskripsi ke Wali Kelas
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          :disabled="saving || rows.length === 0"
          @click="saveAllGrades"
          class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
        >
          {{ saving ? 'Menyimpan...' : 'Simpan Nilai' }}
        </button>
        <button
          type="button"
          :disabled="submitting || !selectedClassId || !selectedSubjectId"
          @click="submitToHomeroom"
          class="px-3.5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
        >
          <SendHorizontal class="w-4 h-4" />
          <span>{{ submitting ? 'Mengirim...' : 'Kirim ke Wali Kelas' }}</span>
        </button>
      </div>
    </div>

    <!-- Filter Kelas, Mapel, Semester -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label class="flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Kelas</span>
          <select v-model="selectedClassId" @change="loadData" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
            <option value="">Pilih kelas...</option>
            <option v-for="c in classes" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Mata Pelajaran</span>
          <select v-model="selectedSubjectId" @change="loadGrades" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
            <option value="">Pilih mapel...</option>
            <option v-for="s in subjects" :key="s.id" :value="s.id">{{ s.name }}</option>
          </select>
        </label>
        <label class="flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Semester</span>
          <select v-model="semester" @change="loadGrades" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </select>
        </label>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-3 border-t border-border">
        <div class="p-3 rounded-lg bg-surface-subtle border border-border">
          <span class="font-label text-label-sm text-on-surface-subtle block">Tahun Ajaran Aktif</span>
          <span class="font-headline text-title-md text-text-primary">{{ activeAcademicYear?.year || '-' }}</span>
        </div>
        <div class="p-3 rounded-lg bg-surface-subtle border border-border">
          <span class="font-label text-label-sm text-on-surface-subtle block">Bobot Nilai Akhir</span>
          <span class="font-headline text-title-md text-text-primary">Tugas 30% • UTS 35% • UAS 35%</span>
        </div>
        <div class="p-3 rounded-lg bg-primary-soft border border-border">
          <span class="font-label text-label-sm text-on-primary-soft block">Rata-Rata Kelas</span>
          <span class="font-headline text-title-md text-text-primary tabular-nums">{{ classAverageText }}</span>
        </div>
      </div>
    </section>

    <!-- Tabel Input Nilai -->
    <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-headline text-title-lg text-text-primary">Daftar Nilai Siswa ({{ rows.length }})</h2>
        <span class="font-mono text-mono-sm text-text-secondary">KKM: 75</span>
      </div>

      <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary">Memuat siswa &amp; nilai...</div>
      <div v-else-if="error" class="p-6 text-body-sm text-error">{{ error }}</div>
      <div v-else-if="rows.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="py-3 px-4">NISN</th>
              <th class="py-3 px-4">Nama Siswa</th>
              <th class="py-3 px-4 text-center">Tugas</th>
              <th class="py-3 px-4 text-center">UTS</th>
              <th class="py-3 px-4 text-center">UAS</th>
              <th class="py-3 px-4 text-right">Akhir</th>
              <th class="py-3 px-4 text-center">Predikat</th>
              <th class="py-3 px-4">Deskripsi Kompetensi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="s in rows" :key="s.id" class="hover:bg-surface-subtle/50">
              <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ s.nisn }}</td>
              <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ s.name }}</td>
              <td class="py-3 px-4 text-center">
                <input v-model="s.tugas" type="number" min="0" max="100" placeholder="-" class="w-16 text-center rounded-md border border-border bg-background font-mono text-body-sm py-1" />
              </td>
              <td class="py-3 px-4 text-center">
                <input v-model="s.uts" type="number" min="0" max="100" placeholder="-" class="w-16 text-center rounded-md border border-border bg-background font-mono text-body-sm py-1" />
              </td>
              <td class="py-3 px-4 text-center">
                <input v-model="s.uas" type="number" min="0" max="100" placeholder="-" class="w-16 text-center rounded-md border border-border bg-background font-mono text-body-sm py-1" />
              </td>
              <td class="py-3 px-4 text-right font-headline text-title-md tabular-nums text-primary">
                {{ formatFinal(calcFinal(s)) }}
              </td>
              <td class="py-3 px-4 text-center">
                <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm" :class="gradeBadgeClass(calcFinal(s))">
                  {{ gradeLetter(calcFinal(s)) }}
                </span>
              </td>
              <td class="py-3 px-4">
                <input v-model="s.description" type="text" placeholder="Deskripsi capaian (opsional)..." class="w-full min-w-[200px] rounded-md border border-border bg-background font-body text-body-sm py-1 px-2.5" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="p-10 text-center text-body-sm text-text-secondary">
        Pilih kelas dan mata pelajaran untuk menampilkan daftar siswa.
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { SendHorizontal } from 'lucide-vue-next'
import { getTeacherClasses, getTeacherSubjects, getTeacherClassStudents } from '../../services/api/guru'
import { getGrades, createGrade, updateGrade } from '../../services/api/grade'
import { submitSubjectReportCard } from '../../services/api/eRapor'

const ui = inject('guruUI')
const ctx = inject('guruContext')

const classes = ref([])
const subjects = ref([])
const selectedClassId = ref('')
const selectedSubjectId = ref('')
const semester = ref('ganjil')
const rows = ref([])
const loading = ref(true)
const saving = ref(false)
const submitting = ref(false)
const error = ref('')

const activeAcademicYear = computed(() => ctx.activeAcademicYear.value)

function calcFinal(r) {
  const vals = []
  if (r.tugas !== '' && r.tugas !== null && r.tugas !== undefined) vals.push({ v: Number(r.tugas), w: 0.3 })
  if (r.uts !== '' && r.uts !== null && r.uts !== undefined) vals.push({ v: Number(r.uts), w: 0.35 })
  if (r.uas !== '' && r.uas !== null && r.uas !== undefined) vals.push({ v: Number(r.uas), w: 0.35 })
  if (vals.length === 0) return null
  const wSum = vals.reduce((a, b) => a + b.w, 0)
  return vals.reduce((a, b) => a + b.v * b.w, 0) / wSum
}

function formatFinal(val) {
  if (val === null || Number.isNaN(val)) return '-'
  return val.toFixed(1).replace('.', ',')
}

function gradeLetter(score) {
  if (score === null) return '-'
  if (score >= 88) return 'A'
  if (score >= 78) return 'B'
  if (score >= 75) return 'C'
  return 'D'
}

function gradeBadgeClass(score) {
  if (score === null) return 'bg-surface-subtle text-on-surface-subtle'
  if (score >= 88) return 'bg-success-soft text-on-success-soft'
  if (score >= 75) return 'bg-primary-soft text-on-primary-soft'
  return 'bg-warning-soft text-on-warning-soft'
}

const classAverageText = computed(() => {
  const finals = rows.value.map(calcFinal).filter((n) => n !== null && !Number.isNaN(n))
  if (!finals.length) return '-'
  return (finals.reduce((a, b) => a + b, 0) / finals.length).toFixed(1).replace('.', ',')
})

async function loadGrades() {
  if (!selectedSubjectId.value || rows.value.length === 0) return
  try {
    const params = { subjectId: selectedSubjectId.value, semester: semester.value }
    if (activeAcademicYear.value?.id) params.academicYearId = activeAcademicYear.value.id
    const res = await getGrades(params)
    const list = Array.isArray(res) ? res : res?.data || []

    rows.value.forEach((r) => {
      r.tugas = ''
      r.uts = ''
      r.uas = ''
      r.ids = { tugas: null, uts: null, uas: null }
    })

    for (const g of list) {
      const target = rows.value.find((r) => r.id === (g.studentId || g.student?.id))
      if (!target) continue
      const type = String(g.type || '').toLowerCase()
      if (type === 'tugas' || type === 'uts' || type === 'uas') {
        target[type] = g.score
        target.ids[type] = g.id
      }
    }
  } catch {
    // ignore fetch error on grades
  }
}

async function loadData() {
  if (!selectedClassId.value) {
    rows.value = []
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const res = await getTeacherClassStudents(selectedClassId.value)
    const list = Array.isArray(res) ? res : res?.data || []
    rows.value = list.map((s) => ({
      id: s.id || s.studentId || s.student?.id,
      nisn: s.nisn || s.student?.nisn || '-',
      name: s.name || s.student?.name || '-',
      tugas: '',
      uts: '',
      uas: '',
      description: '',
      ids: { tugas: null, uts: null, uas: null },
    }))
    await loadGrades()
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa.'
  } finally {
    loading.value = false
  }
}

async function saveAllGrades() {
  if (!selectedSubjectId.value || !activeAcademicYear.value?.id) {
    ui.showToast('Pilih mata pelajaran dan pastikan tahun ajaran aktif tersedia.')
    return
  }
  saving.value = true
  let count = 0
  try {
    for (const r of rows.value) {
      for (const type of ['tugas', 'uts', 'uas']) {
        const val = r[type]
        if (val === '' || val === null || val === undefined) continue
        const score = Number(val)
        if (Number.isNaN(score) || score < 0 || score > 100) continue
        if (r.ids[type]) {
          await updateGrade(r.ids[type], { type, score })
        } else {
          const created = await createGrade({
            studentId: r.id,
            subjectId: selectedSubjectId.value,
            academicYearId: activeAcademicYear.value.id,
            semester: semester.value,
            type,
            score,
          })
          r.ids[type] = created?.id || created?.data?.id || null
        }
        count += 1
      }
    }
    ui.showToast(`${count} nilai berhasil disimpan.`)
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan nilai.')
  } finally {
    saving.value = false
  }
}

async function submitToHomeroom() {
  if (!selectedClassId.value || !selectedSubjectId.value) return
  submitting.value = true
  try {
    const descriptions = rows.value
      .filter((r) => r.description && r.description.trim())
      .map((r) => ({ studentId: r.id, description: r.description.trim() }))

    await submitSubjectReportCard({
      classId: selectedClassId.value,
      subjectId: selectedSubjectId.value,
      academicYearId: activeAcademicYear.value?.id || undefined,
      semester: semester.value,
      weights: { tugas: 0.3, uts: 0.35, uas: 0.35 },
      descriptions: descriptions.length > 0 ? descriptions : undefined,
    })
    ui.showToast('Nilai mata pelajaran berhasil dikirim ke Wali Kelas.')
  } catch (err) {
    if (err?.status === 409 || err?.status === 422) {
      ui.showToast(err.message || 'Konflik mode rapor aktif. Silakan muat ulang halaman dan coba lagi.')
    } else {
      ui.showToast(err.message || 'Gagal mengirim nilai ke Wali Kelas.')
    }
  } finally {
    submitting.value = false
  }
}

async function init() {
  loading.value = true
  try {
    const [clsRes, subjRes] = await Promise.all([getTeacherClasses(), getTeacherSubjects()])
    classes.value = Array.isArray(clsRes) ? clsRes : clsRes?.data || []
    subjects.value = Array.isArray(subjRes) ? subjRes : subjRes?.data || []
    if (ctx.activeAcademicYear.value?.activeSemester) {
      semester.value = ctx.activeAcademicYear.value.activeSemester
    }
    selectedClassId.value = classes.value[0]?.id || ''
    selectedSubjectId.value = subjects.value[0]?.id || ''
    await loadData()
  } catch (err) {
    error.value = err.message || 'Gagal memuat kelas & mata pelajaran.'
    loading.value = false
  }
}

onMounted(init)
</script>
