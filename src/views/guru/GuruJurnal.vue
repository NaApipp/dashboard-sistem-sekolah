<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Bar -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Jurnal Mengajar Harian</h1>
        <p class="font-body text-body-sm text-text-secondary">
          Catat topik pembelajaran dan catatan perkembangan kelas berdasarkan jadwal Anda
        </p>
      </div>
      <span class="px-3 py-1.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
        {{ journals.length }} Catatan Jurnal
      </span>
    </div>

    <!-- Form Tambah / Ubah Jurnal -->
    <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
      <div class="pb-3 border-b border-border flex items-center justify-between">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">
            {{ editingId ? 'Ubah Jurnal Mengajar' : 'Tambah Jurnal Mengajar' }}
          </h2>
          <p class="font-body text-body-sm text-text-secondary">Pilih jadwal Anda dan isi ringkasan materi.</p>
        </div>
        <button v-if="editingId" type="button" @click="cancelEdit" class="text-label-sm text-text-secondary hover:text-text-primary cursor-pointer">
          Batal Ubah
        </button>
      </div>

      <form @submit.prevent="submitJournal" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label class="md:col-span-2 flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Jadwal Mengajar</span>
          <select
            v-model="form.scheduleId"
            :disabled="!!editingId"
            required
            class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3 disabled:opacity-60"
          >
            <option value="">Pilih jadwal...</option>
            <option v-for="sch in schedules" :key="sch.id" :value="sch.id">
              {{ sch.day }} {{ sch.startTime }}–{{ sch.endTime }} • {{ sch.class?.name || '-' }} ({{ sch.subject?.name || '-' }})
            </option>
          </select>
        </label>
        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Tanggal</span>
          <input v-model="form.date" :disabled="!!editingId" type="date" required class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3 disabled:opacity-60" />
        </label>
        <label class="md:col-span-3 flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Topik / Materi Pembelajaran</span>
          <input v-model="form.topic" type="text" required placeholder="Contoh: Aljabar Linear" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3" />
        </label>
        <label class="md:col-span-3 flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Catatan</span>
          <textarea v-model="form.notes" rows="2" placeholder="Latihan soal, keaktifan siswa, dll..." class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"></textarea>
        </label>
        <div class="md:col-span-3 flex justify-end">
          <button
            type="submit"
            :disabled="saving || (!editingId && !form.scheduleId)"
            class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <PlusCircle class="w-4 h-4" />
            <span>{{ saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Jurnal' }}</span>
          </button>
        </div>
      </form>
    </section>

    <!-- Daftar Riwayat Jurnal -->
    <section class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-headline text-title-lg text-text-primary">Riwayat Jurnal Tercatat</h2>
        <input
          v-model="searchQuery"
          @input="onSearch"
          type="search"
          placeholder="Cari topik atau kelas..."
          class="w-full sm:w-64 rounded-lg border border-border bg-surface font-body text-body-sm py-1.5 px-3"
        />
      </div>

      <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary bg-surface rounded-xl border border-border">
        Memuat jurnal mengajar...
      </div>
      <div v-else-if="error" class="p-6 bg-surface rounded-xl border border-error/30 text-body-sm text-error">
        {{ error }}
      </div>
      <div v-else-if="journals.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <article
          v-for="item in journals"
          :key="item.id"
          class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
              {{ item.class?.name || '-' }} • {{ item.subject?.name || '-' }}
            </span>
            <span class="font-mono text-mono-sm text-text-secondary">{{ item.date }}</span>
          </div>
          <h3 class="font-headline text-title-md text-text-primary">{{ item.topic }}</h3>
          <p class="font-body text-body-sm text-text-secondary">{{ item.notes || 'Tidak ada catatan tambahan.' }}</p>
          <div class="pt-2 border-t border-border flex items-center justify-between text-label-sm">
            <span class="text-on-surface-subtle">
              {{ item.schedule ? `${item.schedule.startTime}–${item.schedule.endTime}` : '-' }}
            </span>
            <div class="flex items-center gap-3">
              <button type="button" @click="startEdit(item)" class="text-primary hover:underline cursor-pointer">Ubah</button>
              <button type="button" @click="removeJournal(item.id)" class="text-error hover:underline cursor-pointer">Hapus</button>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="p-10 text-center bg-surface rounded-xl border border-dashed border-border text-body-sm text-text-secondary">
        Belum ada jurnal mengajar tercatat.
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, inject, onMounted, onBeforeUnmount } from 'vue'
import { PlusCircle } from 'lucide-vue-next'
import { getTeacherSchedules } from '../../services/api/guru'
import { getJournals, createJournal, updateJournal, deleteJournal } from '../../services/api/journal'

const ui = inject('guruUI')

function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const schedules = ref([])
const journals = ref([])
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const searchQuery = ref('')
const editingId = ref(null)
let searchTimer = null

const form = reactive({
  scheduleId: '',
  date: todayIso(),
  topic: '',
  notes: '',
})

async function fetchJournals() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (searchQuery.value.trim()) params.search = searchQuery.value.trim()
    const res = await getJournals(params)
    journals.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jurnal mengajar.'
  } finally {
    loading.value = false
  }
}

function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchJournals, 300)
}

function startEdit(item) {
  editingId.value = item.id
  form.scheduleId = item.scheduleId || ''
  form.date = item.date || todayIso()
  form.topic = item.topic || ''
  form.notes = item.notes || ''
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function cancelEdit() {
  editingId.value = null
  form.topic = ''
  form.notes = ''
}

async function submitJournal() {
  if (!form.topic.trim()) return
  saving.value = true
  try {
    if (editingId.value) {
      await updateJournal(editingId.value, {
        topic: form.topic.trim(),
        notes: form.notes.trim() || null,
      })
      ui.showToast('Jurnal mengajar berhasil diperbarui.')
      cancelEdit()
    } else {
      await createJournal({
        scheduleId: form.scheduleId,
        date: form.date,
        topic: form.topic.trim(),
        notes: form.notes.trim() || undefined,
      })
      ui.showToast('Jurnal mengajar berhasil ditambahkan.')
      form.topic = ''
      form.notes = ''
    }
    await fetchJournals()
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan jurnal.')
  } finally {
    saving.value = false
  }
}

async function removeJournal(id) {
  if (!window.confirm('Hapus catatan jurnal ini?')) return
  try {
    await deleteJournal(id)
    ui.showToast('Catatan jurnal dihapus.')
    await fetchJournals()
  } catch (err) {
    ui.showToast(err.message || 'Gagal menghapus jurnal.')
  }
}

onMounted(async () => {
  try {
    const schRes = await getTeacherSchedules()
    schedules.value = Array.isArray(schRes) ? schRes : schRes?.data || []
    if (schedules.value.length > 0) form.scheduleId = schedules.value[0].id
  } catch {
    schedules.value = []
  }
  await fetchJournals()
})

onBeforeUnmount(() => {
  clearTimeout(searchTimer)
})
</script>
