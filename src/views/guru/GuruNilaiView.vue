<script setup>
import { ref, watch, onMounted } from 'vue'
import MobileShell from '../../components/mobile/MobileShell.vue'
import { http, buildQuery } from '../../services/http'

const list = (r) => (Array.isArray(r) ? r : r?.items || r?.data || [])

const kelas = ref([])
const mapel = ref([])
const jadwal = ref([])
const classId = ref('')
const subjectId = ref('')
const type = ref('tugas')
const semester = ref(new Date().getMonth() >= 6 ? 'ganjil' : 'genap')
const daftar = ref([])
const sibuk = ref(false)
const pesan = ref('')

const galat = (e) => {
  pesan.value = e.status === 403 ? 'Ditolak. Nilai hanya bisa diisi guru pengampu.' : e.message
}

// ID tahun ajaran diambil dari data kelas atau jadwal (daftar tahun ajaran khusus admin)
const tahunAjaranId = () => {
  const k = kelas.value.find((x) => x.id === classId.value)
  const j = jadwal.value.find((x) => (x.classId || x.class?.id) === classId.value)
  return k?.academicYearId || k?.academicYear?.id || j?.academicYearId || j?.academicYear?.id
}

onMounted(async () => {
  try {
    const [k, m, j] = await Promise.all([http('/classes'), http('/subjects'), http('/schedules')])
    kelas.value = list(k)
    mapel.value = list(m)
    jadwal.value = list(j)
    classId.value = kelas.value[0]?.id || ''
    subjectId.value = mapel.value[0]?.id || ''
  } catch (e) { galat(e) }
})

let urutan = 0
async function muat() {
  const n = ++urutan
  daftar.value = []
  pesan.value = ''
  if (!classId.value || !subjectId.value) return
  try {
    const [rows, nilai] = await Promise.all([
      http(`/classes/${classId.value}/students`),
      http(`/grades${buildQuery({ subjectId: subjectId.value, limit: 100 })}`),
    ])
    if (n !== urutan) return
    const tahun = tahunAjaranId()
    daftar.value = list(rows).map((row) => {
      const s = row.student || row
      const id = row.studentId || s.id
      const g = list(nilai).find((x) =>
        (x.studentId || x.student?.id) === id &&
        (x.subjectId || x.subject?.id) === subjectId.value &&
        x.type === type.value && x.semester === semester.value &&
        (!x.academicYearId || x.academicYearId === tahun))
      const score = g ? Number(g.score) : ''
      return { id, nama: s.name || s.fullName || s.user?.name || '-', gradeId: g?.id, score, awal: score }
    })
  } catch (e) { if (n === urutan) galat(e) }
}
watch([classId, subjectId, type, semester], muat)

async function simpan() {
  const ubah = daftar.value.filter((s) => s.score !== '' && s.score !== s.awal)
  if (!ubah.length) { pesan.value = 'Tidak ada nilai yang diubah.'; return }
  if (ubah.some((s) => s.score < 0 || s.score > 100)) { pesan.value = 'Nilai harus 0–100.'; return }
  const academicYearId = tahunAjaranId()
  if (!academicYearId) { pesan.value = 'ID tahun ajaran tidak ditemukan di data kelas atau jadwal.'; return }

  sibuk.value = true
  let n = 0
  try {
    for (const s of ubah) {
      if (s.gradeId) {
        await http(`/grades/${s.gradeId}`, { method: 'PATCH', body: JSON.stringify({ score: s.score }) })
      } else {
        const baru = await http('/grades', {
          method: 'POST',
          body: JSON.stringify({
            studentId: s.id, subjectId: subjectId.value, academicYearId,
            semester: semester.value, type: type.value, score: s.score,
          }),
        })
        s.gradeId = baru?.id
      }
      s.awal = s.score
      n++
    }
    pesan.value = `${n} nilai tersimpan.`
  } catch (e) {
    galat(e)
    pesan.value += ` (${n} dari ${ubah.length} tersimpan)`
  } finally { sibuk.value = false }
}
</script>

<template>
  <MobileShell judul="Input nilai">
    <select v-model="classId" class="m-input" aria-label="Kelas" :disabled="sibuk">
      <option v-for="k in kelas" :key="k.id" :value="k.id">{{ k.name }}</option>
    </select>
    <select v-model="subjectId" class="m-input" aria-label="Mata pelajaran" :disabled="sibuk">
      <option v-for="m in mapel" :key="m.id" :value="m.id">{{ m.name }}</option>
    </select>
    <div class="m-grid" style="grid-template-columns: 1fr 1fr">
      <select v-model="type" class="m-input" aria-label="Jenis nilai" :disabled="sibuk">
        <option value="tugas">Tugas</option>
        <option value="uts">UTS</option>
        <option value="uas">UAS</option>
      </select>
      <select v-model="semester" class="m-input" aria-label="Semester" :disabled="sibuk">
        <option value="ganjil">Ganjil</option>
        <option value="genap">Genap</option>
      </select>
    </div>
    <article v-for="s in daftar" :key="s.id" class="m-card m-row">
      <span>{{ s.nama }}</span>
      <input v-model.number="s.score" class="m-input" style="width: 84px; flex-shrink: 0" type="number"
        min="0" max="100" :aria-label="`Nilai ${s.nama}`" @input="pesan = ''" />
    </article>
    <p v-if="pesan" class="m-info" role="status">{{ pesan }}</p>
    <button type="button" class="m-btn utama" :disabled="sibuk || !daftar.length" @click="simpan">
      {{ sibuk ? 'Menyimpan…' : 'Simpan nilai' }}
    </button>
  </MobileShell>
</template>