<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Manajemen Kelas &amp; Rombel</h1>
        <p class="font-body text-body-md text-text-secondary">
          42 rombongan belajar aktif di Tingkat X, XI, dan XII beserta anggota siswa dan guru mapel.
        </p>
      </div>
      <button
        type="button"
        @click="openCreateModal"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shrink-0 transition-colors"
      >
        <Plus aria-hidden="true" class="w-4 h-4" />
        <span>Tambah Kelas</span>
      </button>
    </div>

    <!-- Class Overview Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <span class="font-label text-label-sm text-text-secondary">Tingkat X (Fase E)</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums">14 Rombel</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-mono text-mono-sm">492 Siswa</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <span class="font-label text-label-sm text-text-secondary">Tingkat XI (Fase F)</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums">14 Rombel</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-accent-soft text-on-accent-soft font-mono text-mono-sm">476 Siswa</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <span class="font-label text-label-sm text-text-secondary">Tingkat XII (Fase F)</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums">14 Rombel</p>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-mono text-mono-sm">460 Siswa</span>
      </article>
    </div>

    <!-- Class Table + Detail Split -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <article class="lg:col-span-7 bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kapasitas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr
                v-for="item in classes"
                :key="item.id"
                @click="selectClassItem(item)"
                :class="selectedClass?.id === item.id ? 'bg-primary-soft/30' : 'hover:bg-surface-subtle/50'"
                class="cursor-pointer transition-colors"
              >
                <td class="px-4 py-3 font-medium text-text-primary">{{ item.name }}</td>
                <td class="px-4 py-3">{{ item.homeroom }}</td>
                <td class="px-4 py-3 tabular-nums">{{ item.studentsCount }} / {{ item.capacity }}</td>
                <td class="px-4 py-3 text-right">
                  <button
                    type="button"
                    @click.stop="openEditModal(item)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Class Detail: Members & Teacher Assignments -->
      <article v-if="selectedClass" class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Detail: {{ selectedClass.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              {{ selectedClass.room }} • Wali: {{ selectedClass.homeroom }}
            </p>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
            {{ selectedClass.studentsCount }} Siswa
          </span>
        </div>
        <div class="flex flex-col gap-2">
          <h3 class="font-label text-label-md text-text-primary">Penugasan Guru Mata Pelajaran</h3>
          <ul class="divide-y divide-border font-body text-body-sm">
            <li
              v-for="assign in selectedClass.assignments"
              :key="assign.subject"
              class="py-2 flex justify-between gap-2"
            >
              <span>{{ assign.subject }}</span>
              <span class="font-medium text-text-primary text-right">{{ assign.teacher }}</span>
            </li>
          </ul>
        </div>
        <button
          type="button"
          @click="showToast(`Daftar ${selectedClass.studentsCount} anggota siswa ${selectedClass.name} dibuka`)"
          class="w-full py-2 rounded-md border border-border bg-surface-subtle hover:bg-border/40 font-label text-label-sm text-on-surface-subtle cursor-pointer transition-colors"
        >
          Kelola Anggota Siswa ({{ selectedClass.studentsCount }})
        </button>
      </article>
    </div>

    <!-- Modal Add / Edit Class -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">
            {{ isEditing ? 'Edit Kelas' : 'Tambah Kelas' }}
          </h2>
          <button type="button" @click="showModal = false" aria-label="Tutup modal" class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Rombel</label>
            <input v-model.trim="form.name" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Wali Kelas</label>
            <select v-model="form.homeroom" class="w-full rounded-md border-border text-body-sm">
              <option value="Ratna Dewi, S.Pd">Ratna Dewi, S.Pd</option>
              <option value="Ahmad Fauzi, M.Pd">Ahmad Fauzi, M.Pd</option>
              <option value="Hendra Gunawan, S.E">Hendra Gunawan, S.E</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kapasitas Maksimal</label>
            <input v-model.number="form.capacity" type="number" min="1" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button type="button" @click="showModal = false" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="saveClass" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan</button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Plus, X, CheckCircle2 } from 'lucide-vue-next'
import { getKelasList, createKelas, updateKelas, setHomeroom, getClassStudents } from '../../services/api/kelas'

const classes = ref([])
const selectedClass = ref(null)
const classStudents = ref([])
const loading = ref(false)
const errorMessage = ref('')

const showModal = ref(false)
const isEditing = ref(false)
const form = ref({
  id: null,
  name: '',
  capacity: 36,
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const loadClasses = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getKelasList()
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    classes.value = list.map(item => ({
      id: item.id,
      name: item.name || item.nama || 'Kelas',
      homeroom: item.homeroomTeacher?.name || item.homeroom || 'Belum Ditugaskan',
      homeroomId: item.homeroomTeacherId || null,
      room: item.room || 'Ruang Kelas',
      studentsCount: item.studentsCount || item.students?.length || 0,
      capacity: item.capacity || 36,
      assignments: item.assignments || [{ subject: 'Kurikulum Merdeka', teacher: 'Tim Pengajar' }],
      raw: item,
    }))
    if (classes.value.length > 0 && !selectedClass.value) {
      selectedClass.value = classes.value[0]
      loadClassStudents(selectedClass.value.id)
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat daftar kelas.'
  } finally {
    loading.value = false
  }
}

const loadClassStudents = async (classId) => {
  try {
    const res = await getClassStudents(classId)
    classStudents.value = Array.isArray(res) ? res : (res?.data || [])
  } catch (e) {
    classStudents.value = []
  }
}

onMounted(() => {
  loadClasses()
})

const selectClassItem = (item) => {
  selectedClass.value = item
  loadClassStudents(item.id)
}

const openCreateModal = () => {
  isEditing.value = false
  form.value = { id: null, name: '', capacity: 36 }
  showModal.value = true
}

const openEditModal = (item) => {
  selectedClass.value = item
  isEditing.value = true
  form.value = {
    id: item.id,
    name: item.name,
    capacity: item.capacity,
  }
  showModal.value = true
}

const saveClass = async () => {
  if (!form.value.name) return
  try {
    if (isEditing.value && form.value.id) {
      await updateKelas(form.value.id, {
        name: form.value.name,
        capacity: Number(form.value.capacity),
      })
      showToast('Kelas berhasil diperbarui.')
    } else {
      await createKelas({
        name: form.value.name,
        capacity: Number(form.value.capacity || 36),
      })
      showToast('Kelas berhasil ditambahkan.')
    }
    showModal.value = false
    loadClasses()
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan kelas.')
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>