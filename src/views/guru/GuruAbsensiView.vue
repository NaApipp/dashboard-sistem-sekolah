<script setup>
import { ref, watch, onMounted } from 'vue'
import MobileShell from '../../components/mobile/MobileShell.vue'
import { http } from '../../services/http'

// Cocokkan dengan pilihan "status" di tab Schema Swagger
const STATUS = { H: 'hadir', I: 'izin', S: 'sakit', A: 'alpa' }
const list = (r) => (Array.isArray(r) ? r : r?.items || r?.data || [])
const toSiswa = (row) => {
  const s = row.student || row
  return { id: row.studentId || s.id, nama: s.name || s.fullName || s.user?.name || '-', status: '' }
}

const kelas = ref([])
const classId = ref('')
const tanggal = ref(new Date().toLocaleDateString('en-CA'))
const daftar = ref([])
const sibuk = ref(false)
const pesan = ref('')

const galat = (e) => {
  pesan.value = e.status === 403
    ? 'Ditolak. Absensi hanya bisa diisi wali kelas tersebut atau admin.'
    : e.message
}

onMounted(async () => {
  try {
    kelas.value = list(await http('/classes'))
    classId.value = kelas.value[0]?.id || ''
    if (!classId.value) pesan.value = 'Belum ada kelas untuk akun ini.'
  } catch (e) { galat(e) }
})

watch(classId, async (id) => {
  daftar.value = []
  pesan.value = ''
  if (!id) return
  try {
    const rows = list(await http(`/classes/${id}/students`))
    if (id !== classId.value) return
    daftar.value = rows.map(toSiswa)
    if (!rows.length) pesan.value = 'Belum ada siswa di kelas ini.'
  } catch (e) { galat(e) }
})

const semuaHadir = () => { daftar.value.forEach((s) => (s.status = 'H')); pesan.value = '' }

async function simpan() {
  if (daftar.value.some((s) => !s.status)) {
    pesan.value = 'Masih ada siswa yang belum ditandai.'
    return
  }
  sibuk.value = true
  try {
    await http('/attendances', {
      method: 'POST',
      body: JSON.stringify({
        classId: classId.value,
        date: tanggal.value,
        records: daftar.value.map((s) => ({ studentId: s.id, status: STATUS[s.status] })),
      }),
    })
    pesan.value = 'Absensi tersimpan.'
  } catch (e) { galat(e) } finally { sibuk.value = false }
}
</script>

<template>
  <MobileShell judul="Absensi">
    <select v-model="classId" class="m-input" aria-label="Kelas">
      <option v-for="k in kelas" :key="k.id" :value="k.id">{{ k.name }}</option>
    </select>
    <input v-model="tanggal" type="date" class="m-input" aria-label="Tanggal" @change="pesan = ''" />
    <button type="button" class="m-btn" :disabled="!daftar.length" @click="semuaHadir">Tandai semua hadir</button>
    <article v-for="s in daftar" :key="s.id" class="m-card m-row">
      <span>{{ s.nama }}</span>
      <span class="m-row">
        <button v-for="(_, k) in STATUS" :key="k" type="button" class="m-btn" :class="{ utama: s.status === k }"
          :aria-pressed="s.status === k" @click="s.status = k; pesan = ''">{{ k }}</button>
      </span>
    </article>
    <p v-if="pesan" class="m-info" role="status">{{ pesan }}</p>
    <button type="button" class="m-btn utama" :disabled="sibuk || !daftar.length || !tanggal" @click="simpan">
      {{ sibuk ? 'Menyimpan…' : 'Simpan absensi' }}
    </button>
  </MobileShell>
</template>
