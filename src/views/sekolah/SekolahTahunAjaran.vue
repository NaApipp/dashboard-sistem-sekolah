<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Tahun Ajaran &amp; Semester</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola periode akademik aktif, transisi semester Ganjil/Genap, dan kurikulum sekolah.
        </p>
      </div>
      <button
        type="button"
        @click="openModal"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shrink-0 transition-colors"
      >
        <Plus aria-hidden="true" class="w-4 h-4" />
        <span>Tambah Tahun Ajaran</span>
      </button>
    </div>

    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tahun Ajaran</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Semester Aktif</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Periode</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="item in academicYears"
              :key="item.id"
              :class="item.status === 'active' ? 'bg-success-soft/20' : 'hover:bg-surface-subtle/50'"
              class="transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ item.year }}</td>
              <td class="px-4 py-3">{{ item.semester }}</td>
              <td class="px-4 py-3 tabular-nums">{{ item.period }}</td>
              <td class="px-4 py-3">
                <span
                  :class="item.status === 'active'
                    ? 'bg-success-soft text-on-success-soft'
                    : 'bg-surface-subtle text-on-surface-subtle'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap"
                >
                  {{ item.status === 'active' ? 'Aktif Saat Ini' : 'Selesai (Arsip)' }}
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <button
                  v-if="item.status === 'active'"
                  type="button"
                  @click="transitionSemester(item)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  {{ item.semester === 'Semester Ganjil' ? 'Pindah ke Genap' : 'Pindah ke Ganjil' }}
                </button>
                <button
                  v-else
                  type="button"
                  @click="activateYear(item)"
                  class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer"
                >
                  Aktifkan
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Modal Add Academic Year -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Tambah Tahun Ajaran Baru</h2>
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
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tahun Ajaran (YYYY/YYYY)</label>
            <input
              v-model.trim="form.year"
              type="text"
              placeholder="2027/2028"
              class="w-full rounded-md border-border text-body-sm"
            >
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Semester Aktif</label>
            <select v-model="form.activeSemester" class="w-full rounded-md border-border text-body-sm">
              <option value="ganjil">Ganjil</option>
              <option value="genap">Genap</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <input id="is-active" v-model="form.isActive" type="checkbox" class="rounded border-border text-primary">
            <label for="is-active" class="text-body-sm">Jadikan Tahun Ajaran Aktif</label>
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
            @click="saveYear"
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
import { getTahunAjaranList, createTahunAjaran, updateTahunAjaran } from '../../services/api/tahunAjaran'

const academicYears = ref([])
const loading = ref(false)
const errorMessage = ref('')

const showModal = ref(false)
const form = ref({
  year: '',
  activeSemester: 'ganjil',
  isActive: false,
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

const loadAcademicYears = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getTahunAjaranList()
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    academicYears.value = list.map(item => ({
      id: item.id,
      year: item.year || item.tahun || '2026/2027',
      semester: item.activeSemester === 'genap' ? 'Semester Genap' : 'Semester Ganjil',
      period: item.period || 'Periode Akademik',
      curriculum: item.curriculum || 'Kurikulum Merdeka',
      status: item.isActive ? 'active' : 'archived',
      raw: item,
    }))
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat tahun ajaran.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAcademicYears()
})

const openModal = () => {
  form.value = { year: '', activeSemester: 'ganjil', isActive: false }
  showModal.value = true
}

const saveYear = async () => {
  if (!form.value.year) return
  try {
    await createTahunAjaran({
      year: form.value.year,
      activeSemester: form.value.activeSemester,
      isActive: form.value.isActive,
    })
    showModal.value = false
    showToast(`Tahun ajaran ${form.value.year} berhasil ditambahkan`)
    loadAcademicYears()
  } catch (err) {
    showToast(err?.message || 'Gagal menambah tahun ajaran.')
  }
}

const transitionSemester = async (item) => {
  const nextSemester = item.raw?.activeSemester === 'ganjil' ? 'genap' : 'ganjil'
  try {
    await updateTahunAjaran(item.id, {
      activeSemester: nextSemester,
      isActive: true,
    })
    showToast(`Semester berhasil dialihkan ke ${nextSemester === 'genap' ? 'Genap' : 'Ganjil'}`)
    loadAcademicYears()
  } catch (err) {
    showToast(err?.message || 'Gagal mengubah semester.')
  }
}

const activateYear = async (target) => {
  try {
    await updateTahunAjaran(target.id, {
      isActive: true,
    })
    showToast(`Tahun ajaran ${target.year} diaktifkan`)
    loadAcademicYears()
  } catch (err) {
    showToast(err?.message || 'Gagal mengaktifkan tahun ajaran.')
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
