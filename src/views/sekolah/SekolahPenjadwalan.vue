<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import {
  Copy,
  Plus,
  Send,
  X,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-vue-next'

const route = useRoute()
const schoolSlug = computed(
  () => route.params.schoolSlug || route.params.tenantSlug || 'sma-testing'
)

const activeView = ref('kelas') // 'kelas' | 'guru' | 'ruang' | 'sekolah' | 'ringkasan'
const activeModal = ref(null) // null | 'assign' | 'bulk'

// 7-Selector Toolbar State
const filters = ref({
  tahunAjaran: 'TA 2026/2027',
  semester: 'Semester Ganjil',
  kelas: 'XI IPA 2',
  guru: 'Semua Guru',
  mapel: 'Semua Mapel',
  ruang: 'Semua Ruang',
  hari: 'Senin – Sabtu',
})

// Modal Assign State
const assignForm = ref({
  kelas: 'XI IPA 2',
  slot: 'Jumat • Jam ke-1 (07:00–07:45)',
  mapel: 'Kimia',
  guru: 'GR003 — Budi Santoso, S.Pd.',
  ruang: 'R.204',
  mulai: '07:00',
  selesai: '07:45',
})

// Modal Bulk Copy State
const bulkForm = ref({
  sumber: 'XI IPA 2',
  tujuan: 'XI IPA 3',
})

const toast = ref({
  visible: false,
  message: '',
})
let toastTimer = null

const viewTabs = [
  { id: 'kelas', label: 'Jadwal Kelas' },
  { id: 'guru', label: 'Jadwal Guru' },
  { id: 'ruang', label: 'Jadwal Ruang' },
  { id: 'sekolah', label: 'Jadwal Sekolah' },
  { id: 'ringkasan', label: 'Ringkasan & Statistik' },
]

const headings = {
  kelas: 'Jadwal Mingguan: Kelas XI IPA 2 (Ruang 204)',
  guru: 'Jadwal Mengajar Guru: GR004 — Ratna Dewi, S.Pd.',
  ruang: 'Jadwal Penggunaan Ruang: Ruang 204 (Utilisasi 90%)',
  sekolah: 'Jadwal Lintas Sekolah: Semua Rombel (42 Kelas)',
}

const teacherNames = {
  GR001: 'GR001 — Ahmad Fauzi, S.Pd. (B. Indonesia)',
  GR002: 'GR002 — Siti Aminah, S.Pd. (Fisika)',
  GR003: 'GR003 — Budi Santoso, S.Pd. (Kimia)',
  GR004: 'GR004 — Ratna Dewi, S.Pd. (Matematika)',
  GR005: 'GR005 — Hendra Gunawan, S.E. (B. Inggris)',
}

const gridRows = ref([
  {
    type: 'period',
    label: 'Jam ke-1',
    time: '07:00–07:45',
    slots: {
      Senin: { mapel: 'MTK Wajib', code: 'GR004', room: 'R.204', tone: 'primary' },
      Selasa: { mapel: 'B. Indonesia', code: 'GR001', room: 'R.204', tone: 'accent' },
      Rabu: { mapel: 'Fisika', code: 'GR002', room: 'Lab Fisika', tone: 'success' },
      Kamis: { mapel: 'MTK Wajib', code: 'GR004', room: 'R.204', tone: 'primary' },
      Jumat: { mapel: 'Konflik: Kimia', code: 'GR003', room: 'Bentrok X IPA 1', tone: 'conflict' },
      Sabtu: null,
    },
  },
  {
    type: 'period',
    label: 'Jam ke-2',
    time: '07:45–08:30',
    slots: {
      Senin: { mapel: 'MTK Wajib', code: 'GR004', room: 'R.204', tone: 'primary' },
      Selasa: { mapel: 'B. Indonesia', code: 'GR001', room: 'R.204', tone: 'accent' },
      Rabu: { mapel: 'Fisika', code: 'GR002', room: 'Lab Fisika', tone: 'success' },
      Kamis: null,
      Jumat: { mapel: 'B. Inggris', code: 'GR005', room: 'R.204', tone: 'accent' },
      Sabtu: null,
    },
  },
  {
    type: 'break',
    label: 'Istirahat 1',
    time: '08:30–09:00',
    text: 'ISTIRAHAT PAGI (30 MENIT)',
  },
  {
    type: 'period',
    label: 'Jam ke-3',
    time: '09:00–09:45',
    slots: {
      Senin: { mapel: 'Kimia', code: 'GR003', room: 'R.204', tone: 'success' },
      Selasa: { mapel: 'Biologi', code: 'GR002', room: 'Peringatan Mapel', tone: 'warning' },
      Rabu: { mapel: 'MTK Peminatan', code: 'GR004', room: 'R.204', tone: 'primary' },
      Kamis: { mapel: 'B. Inggris', code: 'GR005', room: 'R.204', tone: 'accent' },
      Jumat: { mapel: 'MTK Wajib', code: 'GR004', room: 'R.204', tone: 'primary' },
      Sabtu: { mapel: 'PJOK', code: 'GR001', room: 'Lapangan', tone: 'accent' },
    },
  },
])

const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

const summaryStats = [
  { label: 'Total Jam', value: '1.482', tone: 'text-text-primary' },
  { label: 'Guru Terjadwal', value: '76 / 78', tone: 'text-text-primary' },
  { label: 'Kelas Terjadwal', value: '40 / 42', tone: 'text-text-primary' },
  { label: 'Jam Kosong', value: '24', tone: 'text-warning' },
  { label: 'Konflik Guru', value: '2', tone: 'text-error' },
  { label: 'Utilisasi Ruang', value: '88%', tone: 'text-primary' },
  { label: 'Kelengkapan', value: '94,2%', tone: 'text-success' },
]

function showToast(message) {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2600)
}

function openAssignModal(day, row, slot) {
  assignForm.value = {
    kelas: filters.value.kelas,
    slot: `${day} • ${row.label} (${row.time})`,
    mapel: slot ? slot.mapel.replace(/^Konflik:\s*/, '') : 'Matematika Wajib',
    guru: slot?.code === 'GR004' ? 'GR004 — Ratna Dewi, S.Pd.' : 'GR003 — Budi Santoso, S.Pd.',
    ruang: slot?.room && !slot.room.startsWith('Bentrok') ? slot.room : 'R.204',
    mulai: row.time.split('–')[0] || '07:00',
    selesai: row.time.split('–')[1] || '07:45',
  }
  activeModal.value = 'assign'
}

function handleTeacherClick(code) {
  showToast(teacherNames[code] || code)
}

function toneCardClass(tone) {
  switch (tone) {
    case 'primary':
      return 'bg-primary-soft border-primary/25 text-on-primary-soft'
    case 'accent':
      return 'bg-accent-soft border-accent/30 text-on-accent-soft'
    case 'success':
      return 'bg-success-soft border-success/25 text-on-success-soft'
    case 'warning':
      return 'bg-warning-soft border-warning text-on-warning-soft'
    case 'conflict':
      return 'bg-warning-soft border-error text-error'
    default:
      return 'bg-surface border-border text-text-primary'
  }
}

function tonePillClass(tone) {
  switch (tone) {
    case 'primary':
      return 'bg-primary text-on-primary'
    case 'accent':
      return 'bg-secondary text-on-secondary'
    case 'success':
      return 'bg-success text-on-primary'
    case 'warning':
      return 'bg-warning text-on-primary'
    case 'conflict':
      return 'bg-error text-on-error'
    default:
      return 'bg-secondary text-on-secondary'
  }
}

function closeModalAndToast(message) {
  activeModal.value = null
  if (message) showToast(message)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="flex flex-col gap-gutter-md">
    <!-- Action Header Strip (menyesuaikan toolbar aksi dari code_3.html) -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div class="flex flex-wrap items-center gap-2">
        <h1 class="font-headline text-title-md text-text-primary">
          Manajemen Jadwal Pelajaran
        </h1>
        <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
          Status: Draft • 2 Konflik
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors duration-state-change"
          @click="activeModal = 'bulk'"
        >
          <Copy class="w-4 h-4" />
          <span>Salin / Massal</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer transition-colors duration-state-change"
          @click="activeModal = 'assign'"
        >
          <Plus class="w-4 h-4" />
          <span>Tambah Jadwal</span>
        </button>
        <RouterLink
          :to="`/${schoolSlug}/sekolah/jadwal-konfigurasi`"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-on-secondary font-label text-label-sm transition-colors duration-state-change"
        >
          <Send class="w-4 h-4" />
          <span>Ajukan Publikasi</span>
        </RouterLink>
      </div>
    </div>

    <!-- View Switcher + 7-Selector Scheduling Toolbar -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
          <button
            v-for="tab in viewTabs"
            :key="tab.id"
            type="button"
            :class="[
              'px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors duration-state-change',
              activeView === tab.id
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-on-surface-subtle hover:text-text-primary',
            ]"
            @click="activeView = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="flex items-center gap-3 font-label text-label-sm">
          <span class="inline-flex items-center gap-1.5 text-error">
            <span class="w-2.5 h-2.5 rounded-full bg-error" />
            2 Konflik
          </span>
          <span class="inline-flex items-center gap-1.5 text-warning">
            <span class="w-2.5 h-2.5 rounded-full bg-warning" />
            1 Peringatan
          </span>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        <select v-model="filters.tahunAjaran" aria-label="Tahun Ajaran" class="rounded-md border-border text-label-sm">
          <option>TA 2026/2027</option>
          <option>TA 2025/2026</option>
        </select>
        <select v-model="filters.semester" aria-label="Semester" class="rounded-md border-border text-label-sm">
          <option>Semester Ganjil</option>
          <option>Semester Genap</option>
        </select>
        <select v-model="filters.kelas" aria-label="Pilih Kelas" class="rounded-md border-border text-label-sm font-medium">
          <option>XI IPA 2</option>
          <option>X IPA 1</option>
          <option>XII IPS 1</option>
        </select>
        <select v-model="filters.guru" aria-label="Pilih Guru" class="rounded-md border-border text-label-sm">
          <option>Semua Guru</option>
          <option>GR001 — Ahmad Fauzi</option>
          <option>GR002 — Siti Aminah</option>
          <option>GR003 — Budi Santoso</option>
          <option>GR004 — Ratna Dewi</option>
        </select>
        <select v-model="filters.mapel" aria-label="Pilih Mapel" class="rounded-md border-border text-label-sm">
          <option>Semua Mapel</option>
          <option>Matematika Wajib</option>
          <option>Bahasa Indonesia</option>
          <option>Fisika Terapan</option>
        </select>
        <select v-model="filters.ruang" aria-label="Pilih Ruang" class="rounded-md border-border text-label-sm">
          <option>Semua Ruang</option>
          <option>R.204</option>
          <option>Lab Fisika</option>
        </select>
        <select v-model="filters.hari" aria-label="Pilih Hari" class="rounded-md border-border text-label-sm">
          <option>Senin – Sabtu</option>
          <option>Senin</option>
          <option>Selasa</option>
          <option>Jumat</option>
        </select>
      </div>
    </div>

    <!-- PANEL A: WEEKLY TIMETABLE GRID -->
    <section
      v-if="activeView !== 'ringkasan'"
      class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
    >
      <div class="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
        <div>
          <h2 class="font-headline text-title-md text-text-primary">
            {{ headings[activeView] || headings.kelas }}
          </h2>
          <p class="font-body text-body-sm text-on-surface-subtle">
            Klik sel kosong untuk menambah jadwal, klik sel terisi untuk edit/pindah/duplikat, atau klik kode guru (GR001) untuk detail pengajar.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary tabular-nums">
          36 / 40 JP Terisi
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[900px]">
          <thead class="sticky top-0 bg-surface-subtle border-b border-border">
            <tr>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-32">Jam &amp; Waktu</th>
              <th
                v-for="day in days"
                :key="day"
                class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle"
              >
                {{ day }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <template v-for="(row, idx) in gridRows" :key="idx">
              <tr v-if="row.type === 'break'" class="bg-surface-subtle">
                <td class="px-3 py-2 border-r border-border">
                  <p class="font-label text-label-sm text-on-surface-subtle">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-on-surface-subtle tabular-nums">{{ row.time }}</p>
                </td>
                <td colspan="6" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle tracking-wide">
                  {{ row.text }}
                </td>
              </tr>

              <tr v-else>
                <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border">
                  <p class="font-label text-label-sm text-text-primary">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-text-secondary tabular-nums">{{ row.time }}</p>
                </td>
                <td v-for="day in days" :key="day" class="p-1.5">
                  <div
                    v-if="row.slots[day]"
                    :class="[
                      'p-2 rounded-lg border cursor-pointer hover:shadow-sm transition-shadow duration-card-hover',
                      toneCardClass(row.slots[day].tone),
                    ]"
                    @click="openAssignModal(day, row, row.slots[day])"
                  >
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-label text-label-sm truncate">{{ row.slots[day].mapel }}</span>
                      <button
                        type="button"
                        :class="[
                          'px-1.5 py-0.5 rounded font-mono text-mono-sm shrink-0 cursor-pointer',
                          tonePillClass(row.slots[day].tone),
                        ]"
                        @click.stop="handleTeacherClick(row.slots[day].code)"
                      >
                        {{ row.slots[day].code }}
                      </button>
                    </div>
                    <p class="text-label-sm mt-1 truncate">{{ row.slots[day].room }}</p>
                  </div>
                  <button
                    v-else
                    type="button"
                    class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
                    @click="openAssignModal(day, row, null)"
                  >
                    + Isi Jam
                  </button>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </section>

    <!-- PANEL B: SCHEDULING SUMMARY DASHBOARD -->
    <section v-else class="flex flex-col gap-gutter-md">
      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-gutter-sm">
        <article
          v-for="stat in summaryStats"
          :key="stat.label"
          class="bg-surface border border-border rounded-xl p-3 shadow-sm"
        >
          <span class="font-label text-label-sm text-text-secondary">{{ stat.label }}</span>
          <p :class="['font-headline text-title-lg tabular-nums mt-1', stat.tone]">
            {{ stat.value }}
          </p>
        </article>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
          <h3 class="font-headline text-title-md text-text-primary">Guru &amp; Kelas Belum Lengkap</h3>
          <ul class="divide-y divide-border font-body text-body-sm">
            <li class="py-2 flex justify-between">
              <span>GR003 — Budi Santoso, S.Pd.</span>
              <span class="text-warning font-label">Kurang 4 JP</span>
            </li>
            <li class="py-2 flex justify-between">
              <span>Kelas X IPA 4</span>
              <span class="text-warning font-label">6 Jam Kosong</span>
            </li>
            <li class="py-2 flex justify-between">
              <span>Kelas XII IPS 2</span>
              <span class="text-warning font-label">4 Jam Kosong</span>
            </li>
          </ul>
        </article>

        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
          <h3 class="font-headline text-title-md text-text-primary">Perubahan Jadwal Terbaru</h3>
          <ul class="divide-y divide-border font-body text-body-sm">
            <li class="py-2 flex justify-between">
              <span>Rina Wulandari memindahkan MTK Wajib (XI IPA 2)</span>
              <span class="text-text-secondary tabular-nums">10 mnt lalu</span>
            </li>
            <li class="py-2 flex justify-between">
              <span>Salin jadwal X IPA 1 ke X IPA 2</span>
              <span class="text-text-secondary tabular-nums">1 jam lalu</span>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- MODAL: ADD / EDIT SCHEDULE -->
    <div
      v-if="activeModal === 'assign'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="activeModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Atur Penugasan Jadwal</h2>
          <button
            type="button"
            class="p-1 text-text-secondary cursor-pointer"
            aria-label="Tutup modal"
            @click="activeModal = null"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="p-3 rounded-lg bg-warning-soft/50 border border-error flex items-start gap-2.5">
          <AlertTriangle class="w-4 h-4 text-error mt-0.5 shrink-0" />
          <div class="font-body text-body-sm">
            <p class="font-label text-error">Konflik Guru Terdeteksi (Merah)</p>
            <p class="text-text-primary">
              <strong>GR003 — Budi Santoso, S.Pd.</strong> sudah terjadwal di kelas
              <strong>X IPA 1 (R.102)</strong> pada hari Jumat Jam ke-1 (07:00–07:45).
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas</label>
            <select v-model="assignForm.kelas" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 2</option>
              <option>X IPA 1</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Hari &amp; Jam ke-</label>
            <select v-model="assignForm.slot" class="w-full rounded-md border-border text-body-sm">
              <option>Jumat • Jam ke-1 (07:00–07:45)</option>
              <option>Senin • Jam ke-1 (07:00–07:45)</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran</label>
            <select v-model="assignForm.mapel" class="w-full rounded-md border-border text-body-sm">
              <option>Kimia</option>
              <option>Matematika Wajib</option>
              <option>Bahasa Indonesia</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Guru &amp; Kode Otomatis</label>
            <select v-model="assignForm.guru" class="w-full rounded-md border-border text-body-sm">
              <option>GR003 — Budi Santoso, S.Pd.</option>
              <option>GR004 — Ratna Dewi, S.Pd.</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Ruang Kelas</label>
            <select v-model="assignForm.ruang" class="w-full rounded-md border-border text-body-sm">
              <option>R.204</option>
              <option>Lab Fisika</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Mulai</label>
              <input v-model="assignForm.mulai" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Selesai</label>
              <input v-model="assignForm.selesai" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="px-3 py-1.5 rounded-md border border-border font-label text-label-sm cursor-pointer"
              @click="closeModalAndToast('Jadwal diduplikasi ke hari berikutnya')"
            >
              Duplikat
            </button>
            <button
              type="button"
              class="px-3 py-1.5 rounded-md border border-error text-error font-label text-label-sm cursor-pointer"
              @click="closeModalAndToast('Slot jadwal dihapus')"
            >
              Hapus
            </button>
          </div>
          <button
            type="button"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
            @click="closeModalAndToast('Jadwal berhasil disimpan')"
          >
            Simpan Jadwal
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: BULK COPY -->
    <div
      v-if="activeModal === 'bulk'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="activeModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Salin Jadwal Antar Kelas</h2>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Sumber</label>
            <select v-model="bulkForm.sumber" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 2</option>
              <option>X IPA 1</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label>
            <select v-model="bulkForm.tujuan" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 3</option>
              <option>XI IPA 4</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button
            type="button"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
            @click="activeModal = null"
          >
            Batal
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
            @click="closeModalAndToast(`Struktur jadwal ${bulkForm.sumber} disalin ke ${bulkForm.tujuan}`)"
          >
            Salin Jadwal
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
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>