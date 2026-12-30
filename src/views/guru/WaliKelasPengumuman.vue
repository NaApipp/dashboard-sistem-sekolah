<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Header Action Row -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="min-w-0">
        <h1 class="font-headline text-headline-md text-text-primary">
          Pengumuman Kelas &amp; Mengajar
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Kirim Informasi ke Kelas Perwalian atau Kelas yang Diajar Sesuai Jadwal
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2.5 shrink-0">
        <span
          class="inline-flex px-3 py-1 rounded-full font-label text-label-sm transition-colors"
          :class="headerBadgeClass"
        >
          {{ headerBadgeText }}
        </span>
        <button
          type="button"
          @click="focusCreateForm"
          class="px-3.5 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <Megaphone class="w-4 h-4 shrink-0" />
          <span>Buat Pengumuman</span>
        </button>
      </div>
    </div>

    <!-- Form Pengumuman & Pilih Target Penerima (Berdampingan) -->
    <section ref="formSectionRef">
      <form
        @submit.prevent="handleSubmit"
        class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
      >
        <!-- Kotak Kiri: Form Buat Pengumuman -->
        <div class="lg:col-span-7 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
          <div class="pb-3 border-b border-border flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-headline text-title-lg text-text-primary">Form Buat Pengumuman</h2>
            <span class="px-3 py-1 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
              Pengirim Otomatis: {{ senderName }}
            </span>
          </div>

          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Judul Pengumuman</span>
            <input
              ref="titleInputRef"
              v-model="form.title"
              type="text"
              required
              placeholder="Contoh: Persiapan Pembagian Rapor & Kehadiran Orang Tua"
              class="rounded-lg border border-border bg-background font-body text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary"
            />
          </label>

          <div class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Isi Pengumuman</span>
            <div class="rounded-lg border border-border bg-background overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
              <div class="px-3 py-2 bg-surface-subtle/60 border-b border-border flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  title="Tebal"
                  @click="applyFormat('bold')"
                  class="px-2.5 py-1 rounded-md bg-surface border border-border hover:bg-surface-subtle font-headline text-label-sm text-text-primary cursor-pointer"
                >
                  B
                </button>
                <button
                  type="button"
                  title="Miring"
                  @click="applyFormat('italic')"
                  class="px-2.5 py-1 rounded-md bg-surface border border-border hover:bg-surface-subtle italic font-body text-label-sm text-text-primary cursor-pointer"
                >
                  I
                </button>
                <button
                  type="button"
                  title="Garis bawah"
                  @click="applyFormat('underline')"
                  class="px-2.5 py-1 rounded-md bg-surface border border-border hover:bg-surface-subtle underline font-body text-label-sm text-text-primary cursor-pointer"
                >
                  U
                </button>
                <button
                  type="button"
                  title="Daftar poin"
                  @click="applyFormat('list')"
                  class="px-2.5 py-1 rounded-md bg-surface border border-border hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"
                >
                  • List
                </button>
                <button
                  type="button"
                  title="Sisipkan tautan"
                  @click="applyFormat('link')"
                  class="px-2.5 py-1 rounded-md bg-surface border border-border hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer"
                >
                  Link
                </button>
              </div>
              <textarea
                ref="contentInputRef"
                v-model="form.content"
                rows="5"
                required
                placeholder="Tulis informasi lengkap untuk siswa kelas tujuan..."
                class="w-full border-0 bg-surface p-3 font-body text-body-sm text-text-primary placeholder:text-text-muted focus:ring-0"
              ></textarea>
            </div>
          </div>

          <div
            v-if="submitError"
            class="px-3 py-2.5 rounded-lg bg-error/10 border border-error/30 font-body text-body-sm text-error"
          >
            {{ submitError }}
          </div>

          <div class="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <span class="font-body text-label-sm text-text-secondary">
              Target role otomatis: <strong class="text-text-primary">Siswa</strong>
              <template v-if="selectedClasses.length > 0">
                • {{ selectedClasses.length }} kelas dipilih
              </template>
            </span>
            <button
              type="submit"
              :disabled="submitting || !canSubmit"
              class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-on-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5 transition-colors"
            >
              <Send class="w-4 h-4 shrink-0" />
              <span>{{ submitButtonLabel }}</span>
            </button>
          </div>
        </div>

        <!-- Kotak Samping (Kanan): Pilih Target Penerima -->
        <aside
          aria-label="Pilih Target Penerima"
          class="lg:col-span-5 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3.5"
        >
          <div class="flex flex-col gap-1">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-headline text-title-lg text-text-primary">Pilih Target Penerima</h2>
              <button
                type="button"
                @click="fetchTargets"
                :disabled="targetsLoading"
                title="Muat ulang daftar target kelas"
                class="p-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-secondary cursor-pointer disabled:opacity-50"
              >
                <RefreshCw class="w-3.5 h-3.5" :class="targetsLoading ? 'animate-spin' : ''" />
              </button>
            </div>
            <p class="font-body text-body-sm text-text-secondary">
              Pilih kelas yang diwalikan, semua kelas yang diajar, atau pilih kelas tertentu.
            </p>
          </div>

          <div
            v-if="targetsError"
            class="p-3 rounded-lg bg-error/10 border border-error/30 font-body text-label-sm text-error"
          >
            {{ targetsError }}
          </div>

          <div class="flex flex-col gap-2">
            <label
              v-if="homeroomClass"
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-colors"
              :class="targetMode === 'walikelas' ? 'border-primary bg-primary-soft/50' : 'border-border bg-surface-subtle/50 hover:bg-surface-subtle'"
            >
              <input
                v-model="targetMode"
                type="radio"
                name="target-mode"
                value="walikelas"
                class="text-primary focus:ring-primary"
              />
              <span class="font-label text-label-md text-text-primary">
                Kelas yang Diwalikan ({{ homeroomClass.name }})
              </span>
            </label>

            <label
              v-if="availableClasses.length > 0"
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-colors"
              :class="targetMode === 'semua-jadwal' ? 'border-primary bg-primary-soft/50' : 'border-border bg-surface-subtle/50 hover:bg-surface-subtle'"
            >
              <input
                v-model="targetMode"
                type="radio"
                name="target-mode"
                value="semua-jadwal"
                class="text-primary focus:ring-primary"
              />
              <span class="font-label text-label-md text-text-primary">
                Semua Kelas yang Diizinkan ({{ availableClasses.length }} Kelas)
              </span>
            </label>
          </div>

          <!-- Ringkasan Semua Kelas yang Diajar -->
          <div
            v-if="targetMode === 'semua-jadwal' && availableClasses.length > 0"
            class="rounded-xl border border-primary/30 bg-primary-soft/40 p-3 flex flex-col gap-2"
          >
            <span class="font-label text-label-sm text-text-primary">
              Otomatis ke {{ availableClasses.length }} Kelas<template v-if="totalAvailableStudents > 0"> ({{ totalAvailableStudents }} Siswa)</template>
            </span>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="cls in availableClasses"
                :key="cls.id"
                class="px-2 py-0.5 rounded-md bg-surface border border-border font-label text-label-sm text-text-primary"
              >
                {{ cls.name }}<template v-if="cls.studentCount !== null"> ({{ cls.studentCount }})</template>
              </span>
            </div>
          </div>

          <!-- Daftar Kelas (Multi-Select Checkbox) -->
          <div class="flex flex-col gap-2 pt-1">
            <div class="flex items-center justify-between gap-2">
              <span class="font-label text-label-sm text-text-secondary">
                Daftar Kelas (Multi-Select Checkbox)
              </span>
              <button
                v-if="availableClasses.length > 0"
                type="button"
                @click="toggleSelectAllClasses"
                class="font-label text-label-sm text-primary hover:underline cursor-pointer"
              >
                {{ allClassesSelected ? 'Hapus Pilihan' : 'Pilih Semua' }}
              </button>
            </div>

            <div
              v-if="targetsLoading && availableClasses.length === 0"
              class="p-4 text-center rounded-lg border border-dashed border-border font-body text-body-sm text-text-secondary"
            >
              Memuat target kelas...
            </div>
            <div
              v-else-if="availableClasses.length === 0"
              class="p-4 text-center rounded-lg border border-dashed border-border font-body text-body-sm text-text-secondary"
            >
              Belum ada kelas perwalian atau kelas mengajar yang diizinkan untuk akun ini.
            </div>
            <div v-else class="grid grid-cols-2 gap-2">
              <label
                v-for="cls in availableClasses"
                :key="cls.id"
                class="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors"
                :class="isClassSelected(cls.id) ? 'border-primary bg-primary-soft/40' : 'border-border bg-surface hover:border-primary/50'"
              >
                <input
                  type="checkbox"
                  :checked="isClassSelected(cls.id)"
                  @change="toggleClassSelection(cls.id)"
                  class="rounded-full text-primary focus:ring-primary shrink-0"
                />
                <div class="min-w-0 flex flex-col">
                  <span class="font-label text-label-sm text-text-primary truncate">{{ cls.name }}</span>
                  <span
                    v-if="cls.isHomeroom && cls.isTaught"
                    class="font-body text-[11px] text-primary leading-tight"
                  >
                    Wali &amp; Mengajar
                  </span>
                  <span
                    v-else-if="cls.isHomeroom"
                    class="font-body text-[11px] text-primary leading-tight"
                  >
                    Perwalian
                  </span>
                  <span
                    v-else-if="cls.studentCount !== null"
                    class="font-body text-[11px] text-text-secondary leading-tight"
                  >
                    {{ cls.studentCount }} Siswa
                  </span>
                  <span
                    v-else
                    class="font-body text-[11px] text-text-secondary leading-tight"
                  >
                    Mengajar
                  </span>
                </div>
              </label>
            </div>
          </div>
        </aside>
      </form>
    </section>

    <!-- Riwayat Pengumuman Terkirim -->
    <section class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <h2 class="font-headline text-title-lg text-text-primary">Riwayat Pengumuman Terkirim</h2>
          <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-mono text-mono-sm tabular-nums">
            {{ announcements.length }}
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <select
            v-if="availableClasses.length > 0"
            v-model="filterClassId"
            @change="fetchAnnouncements"
            aria-label="Filter kelas"
            class="py-1.5 pl-3 pr-8 rounded-lg border border-border bg-surface font-body text-body-sm text-text-primary focus:border-primary focus:ring-primary"
          >
            <option value="">Semua Kelas</option>
            <option v-for="cls in availableClasses" :key="cls.id" :value="cls.id">
              {{ cls.name }}
            </option>
          </select>
          <div class="relative flex-1 sm:w-60">
            <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Cari pengumuman..."
              class="w-full pl-9 pr-3 py-1.5 rounded-lg border border-border bg-surface font-body text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary"
            />
          </div>
          <button
            type="button"
            @click="fetchAnnouncements"
            :disabled="loading"
            title="Muat ulang"
            class="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-surface hover:bg-surface-subtle text-text-secondary cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RefreshCw class="w-4 h-4" :class="loading ? 'animate-spin' : ''" />
          </button>
        </div>
      </div>

      <div
        v-if="loading"
        class="p-12 text-center bg-surface border border-border rounded-xl font-body text-body-sm text-text-secondary"
      >
        Memuat pengumuman...
      </div>
      <div
        v-else-if="error"
        class="p-6 bg-surface border border-error/30 rounded-xl flex flex-wrap items-center justify-between gap-3 font-body text-body-sm text-error"
      >
        <span>{{ error }}</span>
        <button
          type="button"
          @click="fetchAnnouncements"
          class="px-3 py-1.5 rounded-lg border border-border bg-surface text-text-primary font-label text-label-sm hover:bg-surface-subtle cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>
      <div
        v-else-if="filteredAnnouncements.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
      >
        <article
          v-for="item in filteredAnnouncements"
          :key="item.id"
          class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span
              class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
              :class="targetBadgeClass(item)"
            >
              {{ formatAnnouncementTarget(item) }}
            </span>
            <span class="font-mono text-mono-sm text-text-secondary">
              {{ formatDate(item.publishedAt || item.createdAt) }}
            </span>
          </div>
          <h3 class="font-headline text-title-md text-text-primary">{{ item.title }}</h3>
          <p class="font-body text-body-sm text-text-secondary whitespace-pre-line">{{ item.content }}</p>
          <div class="pt-1 mt-auto flex flex-wrap items-center justify-between gap-2">
            <span class="font-label text-label-sm text-success">
              Terkirim • {{ formatStatusMeta(item) }}
            </span>
          </div>
        </article>
      </div>
      <div
        v-else
        class="p-10 text-center bg-surface border border-dashed border-border rounded-xl font-body text-body-sm text-text-secondary"
      >
        {{ searchQuery || filterClassId ? 'Tidak ada pengumuman yang cocok dengan filter saat ini.' : 'Belum ada pengumuman untuk siswa saat ini.' }}
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch, nextTick, onMounted } from 'vue'
import { Megaphone, Send, Search, RefreshCw } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import {
  getAnnouncements,
  getAnnouncementTargets,
  createAnnouncement,
} from '../../services/api/announcement'

const auth = useAuthStore()
const ctx = inject('guruContext')
const ui = inject('guruUI', { showToast: () => {} })

const senderName = computed(() => auth.displayName || 'Guru')

const formSectionRef = ref(null)
const titleInputRef = ref(null)
const contentInputRef = ref(null)

const form = reactive({
  title: '',
  content: '',
})

const targetsLoading = ref(true)
const targetsError = ref('')
const targetData = reactive({
  academicYear: null,
  homeroomClass: null,
  taughtClasses: [],
  allowedClasses: [],
})

const targetMode = ref('walikelas') // 'walikelas' | 'semua-jadwal' | 'jadwal-opsional'
const selectedClassIds = ref([])
const submitting = ref(false)
const submitError = ref('')

const announcements = ref([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')
const filterClassId = ref('')

function getStudentCount(cls) {
  const val = cls?.studentCount ?? cls?.totalStudents ?? cls?._count?.students
  return typeof val === 'number' && !Number.isNaN(val) ? val : null
}

function getClassId(cls) {
  return String(cls?.id || cls?.classId || cls?._id || '')
}

function getClassName(cls) {
  return cls?.name || cls?.className || [cls?.grade, cls?.major].filter(Boolean).join(' ') || 'Kelas'
}

const homeroomClass = computed(() => {
  const apiHr = targetData.homeroomClass
  if (apiHr && getClassId(apiHr)) {
    return {
      id: getClassId(apiHr),
      name: getClassName(apiHr),
      studentCount: getStudentCount(apiHr),
    }
  }
  const ctxHr = ctx.homeroomClass.value
  if (ctxHr && getClassId(ctxHr)) {
    return {
      id: getClassId(ctxHr),
      name: getClassName(ctxHr),
      studentCount: getStudentCount(ctxHr),
    }
  }
  return null
})

const availableClasses = computed(() => {
  const map = new Map()
  const homeroomId = homeroomClass.value?.id || ''
  const taughtIds = new Set(targetData.taughtClasses.map((c) => getClassId(c)).filter(Boolean))

  const pushClass = (cls, flags = {}) => {
    const id = getClassId(cls)
    if (!id) return
    const existing = map.get(id)
    if (existing) {
      if (existing.studentCount === null) existing.studentCount = getStudentCount(cls)
      if (flags.isHomeroom) existing.isHomeroom = true
      if (flags.isTaught) existing.isTaught = true
    } else {
      map.set(id, {
        id,
        name: getClassName(cls),
        studentCount: getStudentCount(cls),
        isHomeroom: Boolean(flags.isHomeroom || id === homeroomId),
        isTaught: Boolean(flags.isTaught || taughtIds.has(id)),
      })
    }
  }

  if (homeroomClass.value) {
    pushClass(homeroomClass.value, { isHomeroom: true })
  }
  for (const cls of targetData.taughtClasses) {
    pushClass(cls, { isTaught: true })
  }
  for (const cls of targetData.allowedClasses) {
    pushClass(cls)
  }

  // Fallback jika API /targets belum mengembalikan daftar apa pun
  if (map.size === 0 && Array.isArray(ctx.classes.value)) {
    for (const cls of ctx.classes.value) {
      pushClass(cls, { isTaught: true })
    }
  }

  return Array.from(map.values())
})

const totalAvailableStudents = computed(() =>
  availableClasses.value.reduce((acc, c) => acc + (c.studentCount || 0), 0)
)

const allClassesSelected = computed(
  () => availableClasses.value.length > 0 && selectedClassIds.value.length === availableClasses.value.length
)

const selectedClasses = computed(() => {
  const set = new Set(selectedClassIds.value)
  return availableClasses.value.filter((c) => set.has(c.id))
})

function syncSelectionToMode() {
  if (targetMode.value === 'walikelas' && homeroomClass.value?.id) {
    selectedClassIds.value = [homeroomClass.value.id]
  } else if (targetMode.value === 'semua-jadwal') {
    selectedClassIds.value = availableClasses.value.map((c) => c.id)
  }
}

watch(
  [homeroomClass, availableClasses],
  ([hr, list]) => {
    if (!hr && targetMode.value === 'walikelas' && list.length > 0) {
      targetMode.value = 'semua-jadwal'
    }
    if (selectedClassIds.value.length === 0) {
      syncSelectionToMode()
    }
  },
  { immediate: true }
)

watch(targetMode, (mode) => {
  if (mode === 'walikelas' || mode === 'semua-jadwal') {
    syncSelectionToMode()
  }
})

function isClassSelected(id) {
  return selectedClassIds.value.includes(String(id))
}

function toggleClassSelection(id) {
  const key = String(id)
  targetMode.value = 'jadwal-opsional'
  if (selectedClassIds.value.includes(key)) {
    selectedClassIds.value = selectedClassIds.value.filter((x) => x !== key)
  } else {
    selectedClassIds.value = [...selectedClassIds.value, key]
  }
}

function toggleSelectAllClasses() {
  targetMode.value = 'jadwal-opsional'
  if (allClassesSelected.value) {
    selectedClassIds.value = []
  } else {
    selectedClassIds.value = availableClasses.value.map((c) => c.id)
  }
}

const currentTargetClassIds = computed(() => {
  if (targetMode.value === 'walikelas' && homeroomClass.value?.id) {
    return [homeroomClass.value.id]
  }
  if (targetMode.value === 'semua-jadwal') {
    return availableClasses.value.map((c) => c.id)
  }
  return selectedClassIds.value
})

const currentTargetLabel = computed(() => {
  if (targetMode.value === 'walikelas' && homeroomClass.value?.name) {
    return `Kelas Diwalikan: ${homeroomClass.value.name}`
  }
  if (targetMode.value === 'semua-jadwal') {
    return `Semua Kelas (${availableClasses.value.length} Kelas)`
  }
  if (selectedClasses.value.length > 0) {
    return `Kelas: ${selectedClasses.value.map((c) => c.name).join(', ')}`
  }
  return 'Belum Dipilih'
})

const headerBadgeText = computed(() => {
  if (targetMode.value === 'walikelas' && homeroomClass.value?.name) {
    return `Target: ${homeroomClass.value.name} (Wali Kelas)`
  }
  if (targetMode.value === 'semua-jadwal') {
    return `Target: Semua Kelas (${availableClasses.value.length} Kelas)`
  }
  if (selectedClasses.value.length > 0) {
    return `Target: ${selectedClasses.value.length} Kelas Terpilih`
  }
  return 'Target: Belum Dipilih'
})

const headerBadgeClass = computed(() => {
  if (targetMode.value === 'walikelas' && homeroomClass.value) {
    return 'bg-primary-soft text-on-primary-soft'
  }
  if (targetMode.value === 'semua-jadwal' || selectedClasses.value.length > 0) {
    return 'bg-accent-soft text-on-accent-soft'
  }
  return 'bg-warning-soft text-on-warning-soft'
})

const canSubmit = computed(() => currentTargetClassIds.value.length > 0)

const submitButtonLabel = computed(() => {
  if (submitting.value) return 'Mengirim...'
  if (targetMode.value === 'walikelas' && homeroomClass.value?.name) {
    return `Kirim ke Kelas Diwalikan (${homeroomClass.value.name})`
  }
  if (targetMode.value === 'semua-jadwal') {
    return `Kirim ke Semua Kelas (${availableClasses.value.length} Kelas)`
  }
  if (selectedClasses.value.length > 0) {
    return `Kirim ke Kelas Terpilih (${selectedClasses.value.length} Kelas)`
  }
  return 'Pilih Minimal 1 Kelas'
})

const filteredAnnouncements = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return announcements.value
  return announcements.value.filter((a) => {
    const clsNames = Array.isArray(a.targetClasses)
      ? a.targetClasses.map((c) => c?.name || '').join(' ').toLowerCase()
      : ''
    return (
      (a.title || '').toLowerCase().includes(q) ||
      (a.content || '').toLowerCase().includes(q) ||
      clsNames.includes(q)
    )
  })
})

function focusCreateForm() {
  formSectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  setTimeout(() => {
    titleInputRef.value?.focus()
  }, 200)
}

function applyFormat(type) {
  const el = contentInputRef.value
  if (!el) return
  const start = el.selectionStart ?? form.content.length
  const end = el.selectionEnd ?? form.content.length
  const selected = form.content.slice(start, end)
  let insert = ''

  if (type === 'bold') insert = `**${selected || 'teks tebal'}**`
  else if (type === 'italic') insert = `*${selected || 'teks miring'}*`
  else if (type === 'underline') insert = `__${selected || 'teks garis bawah'}__`
  else if (type === 'list') {
    if (selected) {
      insert = selected
        .split('\n')
        .map((line) => (line.trim().startsWith('• ') ? line : `• ${line}`))
        .join('\n')
    } else {
      const prefix = start > 0 && form.content[start - 1] !== '\n' ? '\n' : ''
      insert = `${prefix}• Poin pengumuman`
    }
  } else if (type === 'link') {
    insert = `[${selected || 'Judul Tautan'}](https://)`
  }

  form.content = form.content.slice(0, start) + insert + form.content.slice(end)
  nextTick(() => {
    el.focus()
    const cursorPos = start + insert.length
    el.setSelectionRange(cursorPos, cursorPos)
  })
}

async function fetchTargets() {
  targetsLoading.value = true
  targetsError.value = ''
  try {
    const res = await getAnnouncementTargets()
    const data = res?.data || res || {}
    targetData.academicYear = data.academicYear || null
    targetData.homeroomClass = data.homeroomClass || null
    targetData.taughtClasses = Array.isArray(data.taughtClasses) ? data.taughtClasses : []
    targetData.allowedClasses = Array.isArray(data.allowedClasses) ? data.allowedClasses : []

    // Pastikan pilihan default mengikuti data terbaru dari server
    if (targetMode.value === 'walikelas' && !homeroomClass.value && availableClasses.value.length > 0) {
      targetMode.value = 'semua-jadwal'
    }
    syncSelectionToMode()
  } catch (err) {
    targetsError.value = err?.message || 'Gagal memuat daftar target kelas.'
  } finally {
    targetsLoading.value = false
  }
}

async function fetchAnnouncements() {
  loading.value = true
  error.value = ''
  try {
    const params = { targetRole: 'student', limit: 50 }
    if (filterClassId.value) params.classId = filterClassId.value
    const res = await getAnnouncements(params)
    announcements.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err?.message || 'Gagal memuat pengumuman.'
  } finally {
    loading.value = false
  }
}

async function handleSubmit() {
  submitError.value = ''
  const title = form.title.trim()
  const content = form.content.trim()
  const targetClassIds = [...new Set(currentTargetClassIds.value.filter(Boolean))]

  if (!title || !content) {
    submitError.value = 'Judul dan isi pengumuman wajib diisi.'
    return
  }
  if (targetClassIds.length === 0) {
    submitError.value = 'Pilih minimal satu kelas penerima.'
    return
  }

  submitting.value = true
  try {
    await createAnnouncement({
      title,
      content,
      targetRoles: ['student'],
      targetClassIds,
      publishedAt: new Date().toISOString(),
    })
    ui.showToast(`Pengumuman berhasil dikirim (${currentTargetLabel.value}).`)
    form.title = ''
    form.content = ''
    await fetchAnnouncements()
  } catch (err) {
    submitError.value = err?.message || 'Gagal mengirim pengumuman ke server.'
    ui.showToast(submitError.value)
  } finally {
    submitting.value = false
  }
}

function getAnnouncementClassNames(item) {
  if (Array.isArray(item?.targetClasses) && item.targetClasses.length > 0) {
    return item.targetClasses.map((c) => c?.name || c?.id).filter(Boolean)
  }
  if (Array.isArray(item?.targetClassIds) && item.targetClassIds.length > 0) {
    return item.targetClassIds.map((id) => {
      const match = availableClasses.value.find((c) => c.id === String(id))
      return match ? match.name : String(id)
    })
  }
  return []
}

function targetBadgeClass(item) {
  const names = getAnnouncementClassNames(item)
  if (names.length > 0 && homeroomClass.value && names.length === 1 && names[0] === homeroomClass.value.name) {
    return 'bg-primary-soft text-on-primary-soft'
  }
  if (names.length > 0) {
    return 'bg-accent-soft text-on-accent-soft'
  }
  return 'bg-surface-subtle text-on-surface-subtle'
}

function formatAnnouncementTarget(item) {
  const names = getAnnouncementClassNames(item)
  if (names.length > 0) {
    if (homeroomClass.value && names.length === 1 && names[0] === homeroomClass.value.name) {
      return `Kelas Diwalikan: ${names[0]}`
    }
    return `Kelas: ${names.join(', ')}`
  }
  const map = { admin: 'Admin', principal: 'Kepsek', teacher: 'Guru', student: 'Siswa' }
  const roles = Array.isArray(item?.targetRoles) ? item.targetRoles : []
  if (roles.length === 0) return 'Semua Warga Sekolah'
  return `Target: ${roles.map((r) => map[r] || r).join(', ')}`
}

function formatStatusMeta(item) {
  const names = getAnnouncementClassNames(item)
  if (names.length > 0) return `${names.length} Kelas`
  return 'Pengumuman Sekolah'
}

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

onMounted(() => {
  Promise.allSettled([fetchTargets(), fetchAnnouncements()])
})
</script>
