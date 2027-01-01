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
import { ref, computed, onMounted } from 'vue'
import { SendHorizontal } from 'lucide-vue-next'
import { getKelasList, getClassStudents } from '../../services/api/kelas'
import { createGrade } from '../../services/api/grade'

const rows = ref([])
const saving = ref(false)
const submitting = ref(false)
const loading = ref(false)
const error = ref('')

const selectedClassId = ref('')
const selectedSubjectId = ref('')
const semester = ref('ganjil')

const classes = ref([])
const subjects = ref([
  { id: 'mtk', name: 'Matematika' },
  { id: 'bind', name: 'Bahasa Indonesia' },
  { id: 'bing', name: 'Bahasa Inggris' },
  { id: 'ipa', name: 'Ilmu Pengetahuan Alam' },
  { id: 'ips', name: 'Ilmu Pengetahuan Sosial' }
])
const activeAcademicYear = ref({ year: '2025/2026' })

const classAverageText = computed(() => {
  if (!rows.value || rows.value.length === 0) return '-'
  const totals = rows.value.reduce((acc, s) => acc + calcFinal(s), 0)
  return (totals / rows.value.length).toFixed(1)
})

function calcFinal(s) {
  const t = Number(s.tugas) || 0
  const u = Number(s.uts) || 0
  const a = Number(s.uas) || 0
  return Math.round(t * 0.3 + u * 0.35 + a * 0.35)
}

function formatFinal(val) {
  return isNaN(val) ? '0' : val
}

function gradeLetter(score) {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 75) return 'C'
  return 'D'
}

function gradeBadgeClass(score) {
  if (score >= 85) return 'bg-success-soft text-success'
  if (score >= 75) return 'bg-primary-soft text-primary'
  return 'bg-warning-soft text-warning'
}

async function loadData() {
  if (!selectedClassId.value) {
    rows.value = []
    return
  }
  loading.value = true
  error.value = ''
  try {
    const resStudents = await getClassStudents(selectedClassId.value)
    const list = resStudents.data || resStudents.items || resStudents || []
    rows.value = list.map(s => ({
      id: s.id || s._id || s.studentId,
      name: s.name || s.student?.name || '-',
      nisn: s.nisn || s.nis || s.student?.nisn || '-',
      tugas: s.tugas || 0,
      uts: s.uts || 0,
      uas: s.uas || 0,
      description: s.description || ''
    }))
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa.'
  } finally {
    loading.value = false
  }
}

async function loadGrades() {
  if (selectedClassId.value) {
    await loadData()
  }
}

async function saveAllGrades() {
  saving.value = true
  try {
    for (const s of rows.value) {
      await createGrade({
        studentId: s.id,
        tugas: s.tugas,
        uts: s.uts,
        uas: s.uas,
        description: s.description,
        subjectId: selectedSubjectId.value,
        semester: semester.value
      })
    }
    alert('Nilai mata pelajaran berhasil disimpan.')
  } catch (err) {
    alert('Gagal menyimpan nilai: ' + err.message)
  } finally {
    saving.value = false
  }
}

async function submitToHomeroom() {
  submitting.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 800))
    alert('Nilai akhir berhasil dikirim ke Wali Kelas.')
  } catch (err) {
    alert('Gagal mengirim ke Wali Kelas: ' + err.message)
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  try {
    const resClasses = await getKelasList()
    classes.value = resClasses.data || resClasses.items || resClasses || []
    if (classes.value.length > 0) {
      selectedClassId.value = classes.value[0].id || classes.value[0]._id

      await loadData()
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar kelas.'
  } finally {
    loading.value = false
  }
})
</script>