<template>
  <div class="min-h-screen bg-background text-text-primary font-body antialiased">
    <!-- Public Header (No Login Required) -->
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-gutter-md lg:px-gutter-xl py-3 print:static print:border-b-2">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-sm">
          <div class="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
            <CalendarDays class="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="font-headline text-title-lg text-text-primary">{{ schoolName }}</h1>
              <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                Jadwal Resmi • Dipublikasikan
              </span>
            </div>
            <p class="font-body text-body-sm text-text-secondary">
              Portal Jadwal Publik (<span class="font-mono">/{{ schoolSlug }}/jadwal</span>) • TA 2026/2027 • Semester Ganjil
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            @click="handlePrint"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer transition-colors"
          >
            <Printer class="w-4 h-4" aria-hidden="true" />
            <span>Cetak</span>
          </button>
          <button
            type="button"
            @click="showToast('Mengunduh Jadwal_SMAN1_2026.pdf')"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer transition-colors"
          >
            <Download class="w-4 h-4" aria-hidden="true" />
            <span>Unduh PDF</span>
          </button>
          <button
            type="button"
            @click="handleShare"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer transition-colors"
          >
            <Share2 class="w-4 h-4" aria-hidden="true" />
            <span>Bagikan</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
      <!-- Public Filter & Search Bar -->
      <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md print:hidden">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
            <button
              v-for="tab in tabs"
              :key="tab.value"
              type="button"
              @click="activeMode = tab.value"
              :class="activeMode === tab.value
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-on-surface-subtle hover:text-text-primary'"
              class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
            >
              {{ tab.label }}
            </button>
          </div>
          <span class="font-body text-body-sm text-text-secondary">
            Akses terbuka untuk siswa, orang tua, dan guru tanpa login.
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="relative">
            <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              v-model.trim="searchQuery"
              type="text"
              placeholder="Cari kode guru (GR001) atau nama..."
              class="w-full pl-9 rounded-md border-border text-body-sm"
            >
          </div>
          <select v-model="selectedClass" aria-label="Pilih Kelas" class="rounded-md border-border text-body-sm">
            <option value="XI IPA 2">Kelas XI IPA 2</option>
            <option value="X IPA 1">Kelas X IPA 1</option>
            <option value="XII IPS 1">Kelas XII IPS 1</option>
          </select>
          <select v-model="selectedTeacher" aria-label="Pilih Guru" class="rounded-md border-border text-body-sm">
            <option value="ALL">Semua Guru</option>
            <option value="GR001">GR001 — Ahmad Fauzi, S.Pd.</option>
            <option value="GR002">GR002 — Siti Aminah, S.Pd.</option>
            <option value="GR003">GR003 — Budi Santoso, S.Pd.</option>
            <option value="GR004">GR004 — Ratna Dewi, S.Pd.</option>
            <option value="GR005">GR005 — Hendra Gunawan, S.E.</option>
          </select>
          <select v-model="selectedDay" aria-label="Pilih Hari" class="rounded-md border-border text-body-sm">
            <option value="Senin – Sabtu">Senin – Sabtu</option>
            <option value="Senin">Senin</option>
            <option value="Selasa">Selasa</option>
            <option value="Rabu">Rabu</option>
            <option value="Kamis">Kamis</option>
            <option value="Jumat">Jumat</option>
          </select>
        </div>
      </section>

      <!-- Public Timetable Grid -->
      <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="px-4 py-3 border-b border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-headline text-title-md text-text-primary">{{ tableTitle }}</h2>
          <span class="font-mono text-mono-sm text-on-surface-subtle">Ruang 204</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Jam / Waktu</th>
                <th v-for="day in visibleDays" :key="day" class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">
                  {{ day }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <template v-for="row in scheduleRows" :key="row.id">
                <tr v-if="row.isBreak" class="bg-surface-subtle">
                  <td class="px-3 py-2">
                    <p class="font-label text-label-sm text-on-surface-subtle">{{ row.label }}</p>
                    <p class="font-mono text-mono-sm text-on-surface-subtle">{{ row.time }}</p>
                  </td>
                  <td :colspan="visibleDays.length" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle">
                    {{ row.breakText }}
                  </td>
                </tr>

                <tr v-else>
                  <td class="px-3 py-3 bg-surface-subtle/50">
                    <p class="font-label text-label-sm">{{ row.label }}</p>
                    <p class="font-mono text-mono-sm text-text-secondary">{{ row.time }}</p>
                  </td>
                  <td v-for="day in visibleDays" :key="day" class="px-3 py-3">
                    <div
                      v-if="row.slots[day]"
                      :class="[
                        slotColorClass(row.slots[day].variant),
                        isSlotDimmed(row.slots[day]) ? 'opacity-35' : '',
                      ]"
                      class="p-2 rounded-lg transition-opacity"
                    >
                      <p class="font-label">{{ row.slots[day].title }}</p>
                      <p class="font-mono text-mono-sm">{{ row.slots[day].code }} • {{ row.slots[day].room }}</p>
                    </div>
                    <span v-else class="text-text-muted text-label-sm">—</span>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Teacher Code Legend (Public) -->
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <h3 class="font-headline text-title-md text-text-primary mb-3">Daftar Kode Guru Pengajar</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-body text-body-sm">
          <div
            v-for="teacher in filteredTeachers"
            :key="teacher.code"
            class="p-2.5 rounded-lg bg-surface-subtle"
          >
            <span class="font-mono font-medium text-primary">{{ teacher.code }}</span>
            — {{ teacher.name }} ({{ teacher.subject }})
          </div>
        </div>
      </article>
    </main>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md print:hidden"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { CalendarDays, Printer, Download, Share2, Search, CheckCircle2 } from 'lucide-vue-next'

const route = useRoute()
const schoolSlug = computed(() => String(route.params.schoolSlug || 'sma-testing'))
const schoolName = ref('SMA Negeri 1 Nusantara')

const tabs = [
  { value: 'kelas', label: 'Jadwal Per Kelas' },
  { value: 'guru', label: 'Jadwal Guru' },
  { value: 'semua', label: 'Semua Kelas' },
]

const allDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']

const activeMode = ref('kelas')
const searchQuery = ref('')
const selectedClass = ref('XI IPA 2')
const selectedTeacher = ref('ALL')
const selectedDay = ref('Senin – Sabtu')

const teachers = [
  { code: 'GR001', name: 'Ahmad Fauzi, S.Pd.', subject: 'B. Indonesia' },
  { code: 'GR002', name: 'Siti Aminah, S.Pd.', subject: 'Fisika' },
  { code: 'GR003', name: 'Budi Santoso, S.Pd.', subject: 'Kimia' },
  { code: 'GR004', name: 'Ratna Dewi, S.Pd.', subject: 'Matematika' },
]

const scheduleRows = [
  {
    id: 'j1',
    label: 'Jam 1',
    time: '07:00–07:45',
    isBreak: false,
    slots: {
      Senin: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Selasa: { title: 'B. Indonesia', code: 'GR001', room: 'R.204', variant: 'accent' },
      Rabu: { title: 'Fisika', code: 'GR002', room: 'Lab Fisika', variant: 'success' },
      Kamis: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Jumat: { title: 'Kimia', code: 'GR003', room: 'R.204', variant: 'success' },
    },
  },
  {
    id: 'b1',
    label: 'Istirahat',
    time: '08:30–09:00',
    isBreak: true,
    breakText: 'ISTIRAHAT PAGI',
  },
  {
    id: 'j3',
    label: 'Jam 3',
    time: '09:00–09:45',
    isBreak: false,
    slots: {
      Senin: { title: 'Kimia', code: 'GR003', room: 'R.204', variant: 'success' },
      Selasa: { title: 'B. Inggris', code: 'GR005', room: 'R.204', variant: 'accent' },
      Rabu: { title: 'MTK Peminatan', code: 'GR004', room: 'R.204', variant: 'primary' },
      Kamis: { title: 'B. Inggris', code: 'GR005', room: 'R.204', variant: 'accent' },
      Jumat: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
    },
  },
]

const visibleDays = computed(() => {
  if (selectedDay.value === 'Senin – Sabtu') return allDays
  return allDays.filter((d) => d === selectedDay.value)
})

const tableTitle = computed(() => {
  if (activeMode.value === 'guru') return 'Jadwal Mengajar Guru: GR004 — Ratna Dewi, S.Pd.'
  if (activeMode.value === 'semua') return 'Jadwal Resmi Seluruh Kelas (42 Rombel)'
  return `Jadwal Kelas ${selectedClass.value} • Wali Kelas: Ratna Dewi, S.Pd. (GR004)`
})

const filteredTeachers = computed(() => {
  const q = searchQuery.value.toLowerCase()
  if (!q) return teachers
  return teachers.filter(
    (t) => t.code.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q),
  )
})

const isSlotDimmed = (slot) => {
  if (selectedTeacher.value !== 'ALL' && slot.code !== selectedTeacher.value) return true
  const q = searchQuery.value.toLowerCase()
  if (!q) return false
  const teacher = teachers.find((t) => t.code === slot.code)
  const hay = `${slot.code} ${slot.title} ${slot.room} ${teacher?.name || ''}`.toLowerCase()
  return !hay.includes(q)
}

const slotColorClass = (variant) => {
  if (variant === 'accent') return 'bg-accent-soft text-on-accent-soft'
  if (variant === 'success') return 'bg-success-soft text-on-success-soft'
  return 'bg-primary-soft text-on-primary-soft'
}

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const handlePrint = () => {
  showToast('Menyiapkan tampilan cetak jadwal...')
  window.print()
}

const handleShare = async () => {
  const url = `${window.location.origin}/${schoolSlug.value}/jadwal`
  try {
    await navigator.clipboard?.writeText(url)
    showToast(`Tautan ${url} disalin ke clipboard`)
  } catch {
    showToast(`Tautan /${schoolSlug.value}/jadwal siap dibagikan`)
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
