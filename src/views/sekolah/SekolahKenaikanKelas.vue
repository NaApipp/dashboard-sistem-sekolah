<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Kenaikan Kelas &amp; Kelulusan Massal
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Petakan rombel asal ke tingkat berikutnya atau arsipkan siswa kelas XII menjadi Alumni secara serentak.
        </p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button
          type="button"
          @click="confirmModalOpen = true"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer transition-colors"
        >
          <Sparkles class="w-4 h-4" aria-hidden="true" />
          <span>Proses Kenaikan Batch</span>
        </button>
      </div>
    </div>

    <!-- Ringkasan KPI -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Total Siswa Aktif</p>
          <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">1.428</p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">42 Rombel • Tingkat X, XI, XII</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
          <Users class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Siap Naik Kelas (X &amp; XI)</p>
          <p class="font-headline text-headline-md text-success tabular-nums mt-1">964</p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">E-Rapor disahkan Kepala Sekolah</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
          <TrendingUp class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Kandidat Lulus (Kelas XII)</p>
          <p class="font-headline text-headline-md text-on-accent-soft tabular-nums mt-1">464</p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">Menuju Arsip Alumni • 1 ditinjau</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
          <GraduationCap class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>
    </section>

    <!-- Filter Tingkat & Info Batch -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in filterTabs"
          :key="tab.value"
          type="button"
          @click="activeFilter = tab.value"
          :class="activeFilter === tab.value
            ? 'bg-primary text-on-primary'
            : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm tabular-nums">
          {{ selectedRombels.length }} Rombel dipilih ({{ totalSelectedStudents }} Siswa)
        </span>
      </div>
    </section>

    <!-- Tabel Pemetaan Kelas Asal -> Tujuan -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  @change="toggleAll($event.target.checked)"
                  aria-label="Pilih semua rombel"
                  class="rounded border-border-strong text-primary focus:ring-primary cursor-pointer"
                >
              </th>
              <th class="px-4 py-3">Rombel Asal (TA 2026/2027)</th>
              <th class="px-4 py-3">Pemetaan Tujuan (TA 2027/2028)</th>
              <th class="px-4 py-3">Wali Kelas</th>
              <th class="px-4 py-3">Jumlah Siswa</th>
              <th class="px-4 py-3">Status Validasi</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="row in filteredRombels"
              :key="row.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3.5">
                <input
                  v-model="row.selected"
                  type="checkbox"
                  :aria-label="`Pilih rombel ${row.asal}`"
                  class="rounded border-border-strong text-primary focus:ring-primary cursor-pointer"
                >
              </td>
              <td class="px-4 py-3.5 font-label text-label-md text-text-primary whitespace-nowrap">
                {{ row.asal }}
              </td>
              <td class="px-4 py-3.5">
                <div v-if="row.level !== 'xii'" class="flex items-center gap-2">
                  <ArrowRight class="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <select
                    v-model="row.tujuan"
                    class="rounded-md border-border bg-background font-label text-label-sm py-1 pr-7"
                  >
                    <option v-for="opt in row.options" :key="opt" :value="opt">
                      {{ opt }}
                    </option>
                  </select>
                </div>
                <div v-else class="flex items-center gap-2">
                  <Archive class="w-4 h-4 text-on-accent-soft shrink-0" aria-hidden="true" />
                  <span class="px-2.5 py-1 rounded-md bg-accent-soft text-on-accent-soft font-label text-label-sm whitespace-nowrap">
                    Lulus / Arsip Alumni
                  </span>
                </div>
              </td>
              <td class="px-4 py-3.5 text-text-secondary">{{ row.waliKelas }}</td>
              <td class="px-4 py-3.5 font-mono text-mono-sm tabular-nums whitespace-nowrap">
                {{ row.siap }} / {{ row.total }}
              </td>
              <td class="px-4 py-3.5">
                <span
                  :class="row.statusType === 'success'
                    ? 'bg-success-soft text-on-success-soft'
                    : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap"
                >
                  {{ row.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="openReviewModal(row)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Tinjau Siswa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Modal Tinjau Daftar Siswa per Rombel -->
    <div
      v-if="reviewModal.open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Tinjau Siswa — {{ reviewModal.kelas }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Hapus centang jika ada siswa yang tinggal kelas atau ditunda kelulusannya.
            </p>
          </div>
          <button
            type="button"
            @click="reviewModal.open = false"
            aria-label="Tutup modal tinjau siswa"
            class="p-1.5 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div class="divide-y divide-border max-h-64 overflow-y-auto">
          <label
            v-for="student in reviewModal.students"
            :key="student.nis"
            class="flex items-center justify-between py-2.5 cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <input
                v-model="student.checked"
                type="checkbox"
                class="rounded border-border-strong text-primary focus:ring-primary"
              >
              <div>
                <p class="font-label text-label-md text-text-primary">{{ student.nama }}</p>
                <p class="font-mono text-mono-sm text-text-secondary">
                  NIS {{ student.nis }} • Rata-rata {{ student.rataRata }}
                </p>
              </div>
            </div>
            <span
              :class="student.checked
                ? 'bg-success-soft text-on-success-soft'
                : 'bg-warning-soft text-on-warning-soft'"
              class="px-2 py-0.5 rounded-full font-label text-label-sm"
            >
              {{ student.checked ? reviewModal.positiveLabel : 'Ditinjau' }}
            </span>
          </label>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            @click="reviewModal.open = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            @click="saveReviewSelection"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Simpan Pilihan
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Konfirmasi Eksekusi Batch -->
    <div
      v-if="confirmModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
            <ShieldCheck class="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Konfirmasi Proses Batch</h2>
            <p class="font-body text-body-sm text-text-secondary">Perubahan berlaku untuk TA 2027/2028.</p>
          </div>
        </div>

        <div class="p-3 rounded-lg bg-surface-subtle border border-border font-body text-body-sm text-on-surface-subtle flex flex-col gap-1">
          <p>
            <strong class="text-text-primary tabular-nums">{{ promoteCount }} Siswa</strong> akan dipromosikan ke tingkat XI &amp; XII.
          </p>
          <p>
            <strong class="text-text-primary tabular-nums">{{ graduateCount }} Siswa</strong> kelas XII akan diarsipkan sebagai Alumni.
          </p>
        </div>

        <div class="flex justify-end gap-2">
          <button
            type="button"
            @click="confirmModalOpen = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            @click="executeBatch"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Ya, Proses Sekarang
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notifikasi -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import {
  Sparkles,
  Users,
  TrendingUp,
  GraduationCap,
  ArrowRight,
  Archive,
  X,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-vue-next'

const filterTabs = [
  { value: 'all', label: 'Semua Tingkat (42)' },
  { value: 'x', label: 'Kelas X → XI' },
  { value: 'xi', label: 'Kelas XI → XII' },
  { value: 'xii', label: 'Kelas XII → Lulus / Arsip' },
]

const activeFilter = ref('all')
const confirmModalOpen = ref(false)

const rombels = ref([
  {
    id: 1,
    level: 'x',
    selected: true,
    asal: 'X MIPA 1',
    tujuan: 'XI IPA 1',
    options: ['XI IPA 1', 'XI IPA 2', 'XI IPS 1'],
    waliKelas: 'Budi Santoso, S.Pd',
    siap: 36,
    total: 36,
    statusLabel: '100% Rapor Disahkan',
    statusType: 'success',
  },
  {
    id: 2,
    level: 'xi',
    selected: true,
    asal: 'XI IPA 2',
    tujuan: 'XII IPA 2',
    options: ['XII IPA 2', 'XII IPA 1'],
    waliKelas: 'Ratna Dewi, S.Pd',
    siap: 34,
    total: 34,
    statusLabel: '100% Rapor Disahkan',
    statusType: 'success',
  },
  {
    id: 3,
    level: 'xi',
    selected: true,
    asal: 'XI IPS 1',
    tujuan: 'XII IPS 1',
    options: ['XII IPS 1', 'XII IPS 2'],
    waliKelas: 'Siti Aminah, S.Pd',
    siap: 35,
    total: 35,
    statusLabel: '100% Rapor Disahkan',
    statusType: 'success',
  },
  {
    id: 4,
    level: 'xii',
    selected: true,
    asal: 'XII IPA 1',
    tujuan: 'ALUMNI',
    options: [],
    waliKelas: 'Drs. Hendra Wijaya',
    siap: 32,
    total: 32,
    statusLabel: 'SKL & Ijazah Siap',
    statusType: 'success',
  },
  {
    id: 5,
    level: 'xii',
    selected: true,
    asal: 'XII IPS 2',
    tujuan: 'ALUMNI',
    options: [],
    waliKelas: 'Dian Permata, M.Pd',
    siap: 33,
    total: 34,
    statusLabel: '1 Siswa Ditinjau',
    statusType: 'warning',
  },
])

const reviewModal = ref({
  open: false,
  rowId: null,
  kelas: '',
  positiveLabel: 'Naik Kelas',
  students: [],
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2800)
}

const filteredRombels = computed(() => {
  if (activeFilter.value === 'all') return rombels.value
  return rombels.value.filter((r) => r.level === activeFilter.value)
})

const selectedRombels = computed(() => rombels.value.filter((r) => r.selected))

const allSelected = computed(
  () => rombels.value.length > 0 && rombels.value.every((r) => r.selected)
)

const totalSelectedStudents = computed(() =>
  selectedRombels.value.reduce((acc, r) => acc + r.total, 0)
)

const promoteCount = computed(() =>
  selectedRombels.value
    .filter((r) => r.level !== 'xii')
    .reduce((acc, r) => acc + r.total, 0)
)

const graduateCount = computed(() =>
  selectedRombels.value
    .filter((r) => r.level === 'xii')
    .reduce((acc, r) => acc + r.total, 0)
)

const toggleAll = (checked) => {
  rombels.value.forEach((r) => {
    r.selected = checked
  })
}

const openReviewModal = (row) => {
  reviewModal.value = {
    open: true,
    rowId: row.id,
    kelas: row.asal,
    positiveLabel: row.level === 'xii' ? 'Lulus' : 'Naik Kelas',
    students: [
      { nis: '20250101', nama: 'Ahmad Fauzan', rataRata: '89.4', checked: true },
      { nis: '20250102', nama: 'Nadia Putri Pratama', rataRata: '92.1', checked: true },
      { nis: '20250103', nama: 'Rizky Ramadhan', rataRata: '84.8', checked: true },
    ],
  }
}

const saveReviewSelection = () => {
  reviewModal.value.open = false
  showToast('Daftar siswa rombel diperbarui untuk proses batch')
}

const executeBatch = () => {
  confirmModalOpen.value = false
  showToast('Kenaikan kelas & kelulusan massal berhasil diproses untuk TA 2027/2028')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>