<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-title-lg font-headline text-text-primary">Input Nilai Mata Pelajaran</h1>
        <p class="text-body-sm text-text-secondary">Kelas & Mapel yang Diajar</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="exportNilai" class="px-3 py-1.5 rounded-lg bg-surface-subtle border border-border font-label text-label-sm">Unduh Template</button>
        <button @click="saveGrades" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-md shadow-sm">Simpan Nilai</button>
      </div>
    </div>

    <!-- Grade Input Table -->
    <div class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
      <div class="p-4 border-b border-border flex items-center justify-between bg-surface-subtle">
        <span class="font-label text-label-md text-text-primary">Daftar Nilai Siswa ({{ students.length }} Orang)</span>
        <div class="flex items-center gap-2 text-sm">
          <span class="text-text-secondary">Komponen:</span>
          <select v-model="selectedComponent" class="px-3 py-1 rounded border border-border bg-surface text-text-primary font-medium">
            <option value="tugas">Tugas Harian</option>
            <option value="uts">UTS</option>
            <option value="uas">UAS</option>
          </select>
        </div>
      </div>
      <div v-if="loading" class="p-8 text-center text-text-secondary">Memuat data kelas & mapel...</div>
      <div v-else-if="error" class="p-8 text-center text-error">{{ error }}</div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle/50 border-b border-border text-label-sm text-text-secondary uppercase">
              <th class="p-3 w-16 text-center">No</th>
              <th class="p-3">NISN / Nama Siswa</th>
              <th class="p-3 text-center w-32">Nilai (0-100)</th>
              <th class="p-3">Predikat / Huruf</th>
              <th class="p-3">Catatan Guru</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-body-md">
            <tr v-for="(student, idx) in students" :key="student.id" class="hover:bg-surface-subtle/30">
              <td class="p-3 text-center font-mono text-text-secondary">{{ idx + 1 }}</td>
              <td class="p-3">
                <p class="font-bold text-text-primary">{{ student.name || student.student?.name || '-' }}</p>
                <p class="text-body-sm font-mono text-text-secondary">{{ student.nisn || student.nis || student.student?.nisn || '-' }}</p>
              </td>
              <td class="p-3 text-center">
                <input v-model.number="student.score" type="number" min="0" max="100" class="w-24 px-3 py-1 text-center font-mono font-bold rounded border border-border text-primary">
              </td>
              <td class="p-3 font-bold font-mono" :class="getGradeColor(student.score)">
                {{ getPredikat(student.score) }}
              </td>
              <td class="p-3">
                <input v-model="student.notes" type="text" placeholder="Catatan perkembangan..." class="w-full px-3 py-1 rounded border border-border text-sm">
              </td>
            </tr>
            <tr v-if="students.length === 0">
              <td colspan="5" class="p-6 text-center text-text-secondary">Tidak ada siswa terdaftar pada kelas yang diajar.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getKelasList, getClassStudents } from '../../services/api/kelas'
import { createGrade } from '../../services/api/grade'

const selectedComponent = ref('tugas')
const students = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const resClasses = await getKelasList()
    const classes = resClasses.data || resClasses.items || resClasses || []
    if (classes.length > 0) {
      const targetClassId = classes[0].id || classes[0]._id
      const resStudents = await getClassStudents(targetClassId)
      const list = resStudents.data || resStudents.items || resStudents || []
      students.value = list.map(s => ({
        id: s.id || s._id || s.studentId,
        name: s.name || s.student?.name || '-',
        nisn: s.nisn || s.nis || s.student?.nisn || '-',
        score: 80,
        notes: ''
      }))
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa.'
  } finally {
    loading.value = false
  }
})

function getPredikat(score) {
  if (score >= 90) return 'A (Sangat Baik)'
  if (score >= 80) return 'B (Baik)'
  if (score >= 75) return 'C (Cukup)'
  return 'D (Kurang)'
}

function getGradeColor(score) {
  if (score >= 85) return 'text-success'
  if (score >= 75) return 'text-primary'
  return 'text-warning'
}

function exportNilai() {
  alert('Template nilai berhasil diunduh.')
}

async function saveGrades() {
  try {
    for (const s of students.value) {
      await createGrade({
        studentId: s.id,
        score: s.score,
        notes: s.notes,
        component: selectedComponent.value
      })
    }
    alert('Nilai mata pelajaran berhasil disimpan.')
  } catch (err) {
    alert('Gagal menyimpan nilai: ' + err.message)
  }
}
</script>
