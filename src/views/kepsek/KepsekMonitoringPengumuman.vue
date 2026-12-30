<script setup>
import { computed, inject, reactive, ref, onMounted, onBeforeUnmount } from 'vue'
import {
  getPrincipalAnnouncements,
  createPrincipalAnnouncement,
  updatePrincipalAnnouncement,
  deletePrincipalAnnouncement,
} from '../../services/api/kepsek'

const ctx = inject('kepsekContext')

const announcements = ref([])
const loading = ref(true)
const error = ref('')
const selectedAudience = ref('')
const searchQuery = ref('')
const detailItem = ref(null)

const modalOpen = ref(false)
const saving = ref(false)
const editingId = ref(null)
const form = reactive({
  title: '',
  content: '',
  targetRoles: ['student', 'teacher'],
})

const toastMessage = ref('')
let toastTimer = null
let searchTimer = null

const roleOptions = [
  { key: 'student', label: 'Siswa' },
  { key: 'teacher', label: 'Guru' },
  { key: 'admin', label: 'Admin TU' },
  { key: 'principal', label: 'Kepala Sekolah' },
]

const counts = computed(() => ({
  total: announcements.value.length,
  student: announcements.value.filter((a) => Array.isArray(a.targetRoles) && a.targetRoles.includes('student')).length,
  teacher: announcements.value.filter((a) => Array.isArray(a.targetRoles) && a.targetRoles.includes('teacher')).length,
  allRoles: announcements.value.filter((a) => Array.isArray(a.targetRoles) && a.targetRoles.length >= 3).length,
}))

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2800)
}

function formatRoles(roles) {
  if (!Array.isArray(roles) || roles.length === 0) return 'Semua'
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  return roles.map((r) => map[r] || r).join(', ')
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

async function fetchAnnouncements() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 50 }
    if (selectedAudience.value) params.targetRole = selectedAudience.value
    if (searchQuery.value.trim()) params.search = searchQuery.value.trim()
    const res = await getPrincipalAnnouncements(params)
    announcements.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar pengumuman.'
  } finally {
    loading.value = false
  }
}

function onSearchInput() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchAnnouncements, 300)
}

function openCreateModal() {
  editingId.value = null
  form.title = ''
  form.content = ''
  form.targetRoles = ['student', 'teacher']
  modalOpen.value = true
}

function openEditModal(item) {
  editingId.value = item.id
  form.title = item.title || ''
  form.content = item.content || ''
  form.targetRoles = Array.isArray(item.targetRoles) ? [...item.targetRoles] : ['student']
  modalOpen.value = true
}

async function submitAnnouncement() {
  if (!form.title.trim() || !form.content.trim() || form.targetRoles.length === 0) {
    showToast('Judul, isi, dan minimal 1 target audiens wajib diisi.')
    return
  }
  saving.value = true
  try {
    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
      targetRoles: form.targetRoles,
    }
    if (editingId.value) {
      await updatePrincipalAnnouncement(editingId.value, payload)
      showToast('Pengumuman berhasil diperbarui.')
    } else {
      await createPrincipalAnnouncement(payload)
      showToast('Pengumuman baru berhasil diterbitkan.')
    }
    modalOpen.value = false
    await Promise.allSettled([fetchAnnouncements(), ctx.refreshSummary()])
  } catch (err) {
    showToast(err.message || 'Gagal menyimpan pengumuman.')
  } finally {
    saving.value = false
  }
}

async function removeAnnouncement(item) {
  if (!window.confirm(`Hapus pengumuman "${item.title}"?`)) return
  try {
    await deletePrincipalAnnouncement(item.id)
    showToast('Pengumuman berhasil dihapus.')
    await Promise.allSettled([fetchAnnouncements(), ctx.refreshSummary()])
  } catch (err) {
    showToast(err.message || 'Gagal menghapus pengumuman.')
  }
}

onMounted(fetchAnnouncements)
onBeforeUnmount(() => {
  clearTimeout(toastTimer)
  clearTimeout(searchTimer)
})
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring &amp; Kelola Pengumuman</h1>
        <p class="text-xs text-slate-500">Buat, ubah, dan hapus pengumuman resmi sekolah</p>
      </div>
      <div class="flex items-center gap-2.5">
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow-sm hover:bg-blue-700 cursor-pointer"
          @click="openCreateModal"
        >
          + Buat Pengumuman
        </button>
      </div>
    </header>

    <section aria-label="Ringkasan KPI Pengumuman" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Pengumuman</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.total }}</span>
        <span class="text-xs text-slate-500">Hasil filter aktif</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Target Siswa</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ counts.student }}</span>
        <span class="text-xs text-slate-500">Tampil di portal siswa</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Target Guru</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ counts.teacher }}</span>
        <span class="text-xs text-slate-500">Tampil di portal guru</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Lintas Peran (≥3)</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ counts.allRoles }}</span>
        <span class="text-xs text-slate-500">Siaran umum sekolah</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: '', label: 'Semua Target' },
            { key: 'student', label: 'Siswa' },
            { key: 'teacher', label: 'Guru' },
            { key: 'admin', label: 'Admin TU' },
          ]"
          :key="tab.key || 'all'"
          type="button"
          class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
          :class="selectedAudience === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          @click="selectedAudience = tab.key; fetchAnnouncements()"
        >
          {{ tab.label }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        @input="onSearchInput"
        type="search"
        placeholder="Cari judul pengumuman..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      />
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-sm text-slate-500">Memuat pengumuman...</div>

      <div v-else-if="error" class="p-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-red-700">{{ error }}</p>
        <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchAnnouncements">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="announcements.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Judul &amp; Ringkasan</th>
              <th class="px-4 py-3">Target</th>
              <th class="px-4 py-3">Waktu Publikasi</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="item in announcements" :key="item.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ item.title }}</p>
                <p class="text-xs text-slate-500 line-clamp-1">{{ item.content }}</p>
              </td>
              <td class="px-4 py-3.5">
                <span class="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-xs font-medium">
                  {{ formatRoles(item.targetRoles) }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                {{ formatDate(item.publishedAt || item.createdAt) }}
              </td>
              <td class="px-4 py-3.5 text-right whitespace-nowrap space-x-3">
                <button type="button" class="text-xs font-medium text-blue-600 hover:underline cursor-pointer" @click="detailItem = item">
                  Detail
                </button>
                <button type="button" class="text-xs font-medium text-slate-700 hover:underline cursor-pointer" @click="openEditModal(item)">
                  Ubah
                </button>
                <button type="button" class="text-xs font-medium text-red-700 hover:underline cursor-pointer" @click="removeAnnouncement(item)">
                  Hapus
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Belum ada pengumuman yang sesuai dengan filter.
      </div>
    </article>

    <!-- Modal Detail -->
    <div
      v-if="detailItem"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailItem = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-3">
        <div class="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">{{ detailItem.title }}</h2>
            <p class="text-xs text-slate-500">
              Target: {{ formatRoles(detailItem.targetRoles) }} • {{ formatDate(detailItem.publishedAt || detailItem.createdAt) }}
            </p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailItem = null">
            Tutup
          </button>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{{ detailItem.content }}</p>
      </div>
    </div>

    <!-- Modal Create / Edit -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="modalOpen = false"
    >
      <form
        @submit.prevent="submitAnnouncement"
        class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-4"
      >
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 class="font-semibold text-slate-900">{{ editingId ? 'Ubah Pengumuman' : 'Buat Pengumuman Baru' }}</h2>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="modalOpen = false">
            Tutup
          </button>
        </div>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Judul</span>
          <input v-model="form.title" type="text" required class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
        </label>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Isi Pengumuman</span>
          <textarea v-model="form.content" rows="4" required class="rounded-lg border border-slate-200 text-sm py-2 px-3"></textarea>
        </label>

        <div class="flex flex-col gap-1.5">
          <span class="text-xs font-medium text-slate-700">Target Audiens</span>
          <div class="flex flex-wrap gap-3">
            <label v-for="r in roleOptions" :key="r.key" class="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
              <input v-model="form.targetRoles" :value="r.key" type="checkbox" class="rounded border-slate-300 text-blue-600" />
              <span>{{ r.label }}</span>
            </label>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50 cursor-pointer"
            @click="modalOpen = false"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="saving"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-50"
          >
            {{ saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Terbitkan' }}
          </button>
        </div>
      </form>
    </div>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>
