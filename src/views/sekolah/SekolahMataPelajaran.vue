<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Daftar Mata Pelajaran</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola kurikulum, standar KKM, alokasi jam pelajaran, dan kelompok mata pelajaran.
        </p>
      </div>
      <button
        type="button"
        @click="openCreateModal"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shrink-0 transition-colors"
      >
        <Plus aria-hidden="true" class="w-4 h-4" />
        <span>Tambah Mata Pelajaran</span>
      </button>
    </div>

    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kode</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Mata Pelajaran</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelompok</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">KKM</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Alokasi</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="subject in subjects" :key="subject.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-4 py-3 font-mono text-mono-sm text-text-primary">{{ subject.code }}</td>
              <td class="px-4 py-3 font-medium text-text-primary">{{ subject.name }}</td>
              <td class="px-4 py-3">
                <span :class="groupBadgeClass(subject.groupType)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                  {{ subject.groupLabel }}
                </span>
              </td>
              <td class="px-4 py-3 font-mono tabular-nums">{{ subject.kkm }}</td>
              <td class="px-4 py-3 tabular-nums">{{ subject.hoursPerWeek }} JP/mgg</td>
              <td class="px-4 py-3 text-right">
                <button
                  type="button"
                  @click="openEditModal(subject)"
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

    <!-- Modal Add / Edit Subject -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">
            {{ isEditing ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran' }}
          </h2>
          <button
            type="button"
            @click="showModal = false"
            aria-label="Tutup modal"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kode Mapel</label>
            <input v-model.trim="form.code" type="text" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Mata Pelajaran</label>
            <input v-model.trim="form.name" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelompok</label>
            <select v-model="form.groupType" class="w-full rounded-md border-border text-body-sm">
              <option value="wajib">Wajib Nasional</option>
              <option value="mipa">Peminatan MIPA</option>
              <option value="ips">Peminatan IPS</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Nilai KKM</label>
              <input v-model.number="form.kkm" type="number" min="0" max="100" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">JP / Minggu</label>
              <input v-model.number="form.hoursPerWeek" type="number" min="1" max="20" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            @click="showModal = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            @click="saveSubject"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Simpan
          </button>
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
import { getMapelList, createMapel, updateMapel } from '../../services/api/mapel'

const groupLabelMap = {
  wajib: 'Wajib Nasional',
  mipa: 'Peminatan MIPA',
  ips: 'Peminatan IPS',
}

const subjects = ref([])
const loading = ref(false)
const errorMessage = ref('')

const showModal = ref(false)
const isEditing = ref(false)
const form = ref({
  id: null,
  code: '',
  name: '',
  groupType: 'wajib',
  kkm: 75,
  hoursPerWeek: 4,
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

const loadSubjects = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getMapelList()
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    subjects.value = list.map(s => ({
      id: s.id,
      code: s.code || s.kode || 'MAPEL',
      name: s.name || s.nama || 'Mata Pelajaran',
      groupType: s.groupType || s.kelompok || 'wajib',
      groupLabel: groupLabelMap[s.groupType || s.kelompok] || 'Wajib Nasional',
      kkm: s.kkm || 75,
      hoursPerWeek: s.hoursPerWeek || s.jam || 4,
    }))
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat mata pelajaran.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadSubjects()
})

const groupBadgeClass = (groupType) => {
  if (groupType === 'mipa' || groupType === 'ips') {
    return 'bg-accent-soft text-on-accent-soft'
  }
  return 'bg-primary-soft text-on-primary-soft'
}

const openCreateModal = () => {
  isEditing.value = false
  form.value = { id: null, code: '', name: '', groupType: 'wajib', kkm: 75, hoursPerWeek: 4 }
  showModal.value = true
}

const openEditModal = (subject) => {
  isEditing.value = true
  form.value = {
    id: subject.id,
    code: subject.code,
    name: subject.name,
    groupType: subject.groupType,
    kkm: subject.kkm,
    hoursPerWeek: subject.hoursPerWeek,
  }
  showModal.value = true
}

const saveSubject = async () => {
  if (!form.value.code || !form.value.name) return
  try {
    if (isEditing.value && form.value.id) {
      await updateMapel(form.value.id, {
        code: form.value.code,
        name: form.value.name,
        groupType: form.value.groupType,
        kkm: Number(form.value.kkm),
        hoursPerWeek: Number(form.value.hoursPerWeek),
      })
      showToast('Mata pelajaran berhasil diperbarui.')
    } else {
      await createMapel({
        code: form.value.code,
        name: form.value.name,
        groupType: form.value.groupType,
        kkm: Number(form.value.kkm || 75),
        hoursPerWeek: Number(form.value.hoursPerWeek || 4),
      })
      showToast('Mata pelajaran berhasil ditambahkan.')
    }
    showModal.value = false
    loadSubjects()
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan mata pelajaran.')
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>