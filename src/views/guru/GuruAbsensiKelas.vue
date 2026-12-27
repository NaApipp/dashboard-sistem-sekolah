<template>
  <div class="space-y-6">
    <div class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-title-lg font-headline text-text-primary">Absensi Mengajar Per Kelas & Mapel</h1>
        <p class="text-body-sm text-text-secondary" v-if="isWaliKelas">Wali Kelas • Kelas ID: {{ homeroomClassId }}</p>
        <p class="text-body-sm text-text-secondary" v-else>Bukan Wali Kelas</p>
      </div>
      <div class="flex items-center gap-3" v-if="isWaliKelas">
        <button @click="markAll('Hadir')" :disabled="loading" class="px-3 py-1.5 rounded-lg bg-success-soft text-on-success-soft font-label text-label-sm disabled:opacity-50">Semua Hadir</button>
        <button @click="saveAttendance" :disabled="loading" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-md shadow-sm disabled:opacity-50">Simpan Absensi</button>
      </div>
    </div>

    <!-- Attendance Table -->
    <div class="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
      <div class="p-4 border-b border-border flex items-center justify-between bg-surface-subtle">
        <span class="font-label text-label-md text-text-primary">Daftar Siswa ({{ students.length }} Orang)</span>
        <span class="text-body-sm text-text-secondary" v-if="!loading && isWaliKelas">Hadir: {{ countStatus('Hadir') }} | Izin: {{ countStatus('Izin') }} | Sakit: {{ countStatus('Sakit') }} | Alfa: {{ countStatus('Alfa') }}</span>
      </div>
      <div v-if="loading" class="p-8 text-center text-text-secondary">Memuat data kelas & siswa...</div>
      <div v-else-if="!isWaliKelas" class="p-8 text-center text-amber-800 bg-amber-50">
        <p class="font-bold text-lg mb-1">Akses Absensi Dibatasi</p>
        <p class="text-sm text-amber-700">Absensi hanya dapat dilakukan oleh wali kelas (homeroomClass dari profil Anda).</p>
      </div>
      <div v-else-if="error" class="p-8 text-center text-error">{{ error }}</div>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle/50 border-b border-border text-label-sm text-text-secondary uppercase">
              <th class="p-3 w-16 text-center">No</th>
              <th class="p-3">NISN / Nama</th>
              <th class="p-3 text-center">Status Kehadiran</th>
              <th class="p-3">Keterangan / Catatan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border text-body-md">
            <tr v-for="(student, idx) in students" :key="student.id" class="hover:bg-surface-subtle/30">
              <td class="p-3 text-center font-mono text-text-secondary">{{ idx + 1 }}</td>
              <td class="p-3">
                <p class="font-bold text-text-primary">{{ student.name || student.student?.name || '-' }}</p>
                <p class="text-body-sm font-mono text-text-secondary">{{ student.nisn || student.nis || student.student?.nisn || '-' }}</p>
              </td>
              <td class="p-3">
                <div class="flex items-center justify-center gap-2">
                  <button v-for="status in ['Hadir', 'Sakit', 'Izin', 'Alfa']" :key="status" @click="student.status = status" class="px-2.5 py-1 rounded text-xs font-semibold transition-colors" :class="student.status === status ? getStatusClass(status) : 'bg-surface-subtle text-text-secondary hover:bg-border'">
                    {{ status }}
                  </button>
                </div>
              </td>
              <td class="p-3">
                <input v-model="student.notes" type="text" placeholder="Catatan opsional..." class="w-full px-3 py-1 rounded border border-border text-sm">
              </td>
            </tr>
            <tr v-if="students.length === 0">
              <td colspan="4" class="p-6 text-center text-text-secondary">Tidak ada data siswa di kelas ini.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { getKelasList, getClassStudents } from '../../services/api/kelas'
import { createAttendance } from '../../services/api/attendance'

const auth = useAuthStore()
const students = ref([])
const loading = ref(true)
const error = ref('')

const homeroomClassId = computed(() => {
  return auth.user?.homeroomClassId || auth.user?.homeroomClass?._id || auth.user?.homeroomClass?.id || null
})

const isWaliKelas = computed(() => {
  return !!homeroomClassId.value || !!auth.user?.isWaliKelas
})

onMounted(async () => {
  try {
    let targetClassId = homeroomClassId.value
    if (!targetClassId) {
      const resClasses = await getKelasList()
      const classes = resClasses.data || resClasses.items || resClasses || []
      if (classes.length > 0) {
        targetClassId = classes[0].id || classes[0]._id
      }
    }

    if (targetClassId) {
      const resStudents = await getClassStudents(targetClassId)
      const list = resStudents.data || resStudents.items || resStudents || []
      students.value = list.map(s => ({
        id: s.id || s._id || s.studentId,
        name: s.name || s.student?.name || '-',
        nisn: s.nisn || s.nis || s.student?.nisn || '-',
        status: 'Hadir',
        notes: ''
      }))
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat siswa kelas perwalian.'
  } finally {
    loading.value = false
  }
})

function countStatus(st) {
  return students.value.filter(s => s.status === st).length
}

function markAll(status) {
  students.value.forEach(s => s.status = status)
}

function getStatusClass(status) {
  switch (status) {
    case 'Hadir': return 'bg-success text-on-success'
    case 'Sakit': return 'bg-warning text-on-warning'
    case 'Izin': return 'bg-primary text-on-primary'
    case 'Alfa': return 'bg-error text-on-error'
    default: return 'bg-surface-subtle text-text-primary'
  }
}

async function saveAttendance() {
  try {
    for (const s of students.value) {
      await createAttendance({
        studentId: s.id,
        status: s.status,
        notes: s.notes
      })
    }
    alert('Absensi berhasil disimpan.')
  } catch (err) {
    alert('Gagal menyimpan absensi: ' + err.message)
  }
}
</script>
