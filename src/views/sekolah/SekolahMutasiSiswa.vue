<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header Aksi -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Mutasi Siswa (Pindah Masuk &amp; Keluar)
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Catat perpindahan siswa antar sekolah di tengah semester, kelola nomor surat pindah, dan sinkronkan ke rombel aktif.
        </p>
      </div>
      <button
        type="button"
        @click="openModal"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer shrink-0 transition-colors"
      >
        <Plus class="w-4 h-4" aria-hidden="true" />
        <span>Catat Mutasi Baru</span>
      </button>
    </div>

    <!-- Ringkasan KPI -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Total Mutasi TA 2026/2027</p>
          <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">
            {{ totalCount }} Siswa
          </p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">Semester Ganjil Berjalan</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
          <ArrowLeftRight class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Siswa Pindah Masuk</p>
          <p class="font-headline text-headline-md text-success tabular-nums mt-1">
            {{ masukCount }} Siswa
          </p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">Otomatis masuk daftar rombel</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
          <UserPlus class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>

      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex items-center justify-between">
        <div>
          <p class="font-label text-label-sm text-text-secondary">Siswa Pindah Keluar</p>
          <p class="font-headline text-headline-md text-warning tabular-nums mt-1">
            {{ keluarCount }} Siswa
          </p>
          <p class="font-body text-body-sm text-text-secondary mt-0.5">Surat pindah &amp; rapor sisipan siap</p>
        </div>
        <div class="w-11 h-11 rounded-xl bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0">
          <UserMinus class="w-5 h-5" aria-hidden="true" />
        </div>
      </div>
    </section>

    <!-- Filter Bar -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="typeFilter = 'all'"
          :class="typeFilter === 'all'
            ? 'bg-primary text-on-primary'
            : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Semua ({{ totalCount }})
        </button>
        <button
          type="button"
          @click="typeFilter = 'masuk'"
          :class="typeFilter === 'masuk'
            ? 'bg-primary text-on-primary'
            : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Pindah Masuk ({{ masukCount }})
        </button>
        <button
          type="button"
          @click="typeFilter = 'keluar'"
          :class="typeFilter === 'keluar'
            ? 'bg-primary text-on-primary'
            : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Pindah Keluar ({{ keluarCount }})
        </button>
      </div>

      <div class="relative w-full sm:w-64">
        <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          v-model.trim="searchQuery"
          type="search"
          aria-label="Cari nama atau NISN"
          placeholder="Cari nama atau NISN..."
          class="w-full pl-9 pr-3 py-1.5 rounded-lg border-border bg-background font-body text-body-sm"
        >
      </div>
    </section>

    <!-- Tabel Mutasi Siswa -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
              <th class="px-4 py-3">Tanggal</th>
              <th class="px-4 py-3">Nama Siswa &amp; NISN</th>
              <th class="px-4 py-3">Jenis Mutasi</th>
              <th class="px-4 py-3">Sekolah Asal / Tujuan</th>
              <th class="px-4 py-3">Rombel</th>
              <th class="px-4 py-3">Status Berkas</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr
              v-for="item in filteredRows"
              :key="item.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3.5 tabular-nums text-text-secondary whitespace-nowrap">{{ item.tanggal }}</td>
              <td class="px-4 py-3.5">
                <p class="font-label text-label-md text-text-primary">{{ item.nama }}</p>
                <p class="font-mono text-mono-sm text-text-secondary">NISN {{ item.nisn }}</p>
              </td>
              <td class="px-4 py-3.5 whitespace-nowrap">
                <span
                  :class="item.type === 'masuk'
                    ? 'bg-success-soft text-on-success-soft'
                    : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ item.type === 'masuk' ? 'Pindah Masuk' : 'Pindah Keluar' }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-text-primary">{{ item.sekolah }}</td>
              <td class="px-4 py-3.5 font-label text-label-sm whitespace-nowrap">{{ item.rombel }}</td>
              <td class="px-4 py-3.5 whitespace-nowrap">
                <span
                  :class="statusBadgeClass(item.statusTone)"
                  class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ item.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="handleRowAction(item)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  {{ item.actionLabel }}
                </button>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="7" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada data mutasi yang cocok dengan filter atau pencarian.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Modal Catat Mutasi Baru -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <form
        @submit.prevent="submitMutasi"
        class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Catat Mutasi Siswa Baru</h2>
          <button
            type="button"
            @click="modalOpen = false"
            aria-label="Tutup modal"
            class="p-1.5 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div class="flex flex-col gap-3">
          <div>
            <label for="mutasi-jenis" class="block font-label text-label-sm text-text-secondary mb-1">
              Jenis Mutasi
            </label>
            <select
              id="mutasi-jenis"
              v-model="draft.type"
              class="w-full rounded-md border-border text-body-sm"
            >
              <option value="masuk">Pindah Masuk (Siswa Baru Pindahan)</option>
              <option value="keluar">Pindah Keluar (Mutasi ke Sekolah Lain)</option>
            </select>
          </div>

          <div>
            <label for="mutasi-nama" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Lengkap Siswa
            </label>
            <input
              id="mutasi-nama"
              v-model.trim="draft.nama"
              type="text"
              required
              placeholder="Contoh: Raka Aditya"
              class="w-full rounded-md border-border text-body-sm"
            >
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="mutasi-nisn" class="block font-label text-label-sm text-text-secondary mb-1">
                NISN
              </label>
              <input
                id="mutasi-nisn"
                v-model.trim="draft.nisn"
                type="text"
                required
                placeholder="008xxxxxxx"
                class="w-full rounded-md border-border font-mono text-body-sm"
              >
            </div>
            <div>
              <label for="mutasi-rombel" class="block font-label text-label-sm text-text-secondary mb-1">
                Rombel Tujuan
              </label>
              <select
                id="mutasi-rombel"
                v-model="draft.rombel"
                class="w-full rounded-md border-border text-body-sm"
              >
                <option value="X MIPA 1">X MIPA 1</option>
                <option value="XI IPA 2">XI IPA 2</option>
                <option value="XI IPS 1">XI IPS 1</option>
              </select>
            </div>
          </div>

          <div>
            <label for="mutasi-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
              Sekolah Asal / Tujuan
            </label>
            <input
              id="mutasi-sekolah"
              v-model.trim="draft.sekolahRaw"
              type="text"
              required
              placeholder="Nama sekolah asal atau tujuan"
              class="w-full rounded-md border-border text-body-sm"
            >
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            @click="modalOpen = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Simpan Mutasi
          </button>
        </div>
      </form>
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
  Plus,
  ArrowLeftRight,
  UserPlus,
  UserMinus,
  Search,
  X,
  CheckCircle2,
} from 'lucide-vue-next'

const typeFilter = ref('all') // 'all' | 'masuk' | 'keluar'
const searchQuery = ref('')
const modalOpen = ref(false)

// Offset baseline agar angka KPI sesuai ringkasan TA 2026/2027 (18 total: 11 masuk, 7 keluar)
const baseCounts = { masuk: 9, keluar: 6 }

const rows = ref([
  {
    id: 1,
    tanggal: '18 Des 2026',
    nama: 'Farhan Akbar Pratama',
    nisn: '0087123490',
    type: 'masuk',
    sekolah: 'Dari SMAN 3 Bandung',
    rombel: 'XI IPA 2',
    statusLabel: 'Dapodik Sinkron',
    statusTone: 'primary',
    actionLabel: 'Lihat Surat',
  },
  {
    id: 2,
    tanggal: '12 Des 2026',
    nama: 'Clarissa Putri Wijaya',
    nisn: '0084112299',
    type: 'keluar',
    sekolah: 'Ke SMAN 1 Surabaya',
    rombel: 'X MIPA 3',
    statusLabel: 'Surat Pindah Terbit',
    statusTone: 'success',
    actionLabel: 'Cetak Surat',
  },
  {
    id: 3,
    tanggal: '04 Des 2026',
    nama: 'Bagas Mahendra',
    nisn: '0091238844',
    type: 'masuk',
    sekolah: 'Dari MAN 2 Yogyakarta',
    rombel: 'XI IPS 1',
    statusLabel: 'Menunggu SKHN',
    statusTone: 'warning',
    actionLabel: 'Lengkapi',
  },
])

const draft = ref({
  type: 'masuk',
  nama: '',
  nisn: '',
  rombel: 'X MIPA 1',
  sekolahRaw: '',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2600)
}

const masukCount = computed(
  () => baseCounts.masuk + rows.value.filter((r) => r.type === 'masuk').length
)
const keluarCount = computed(
  () => baseCounts.keluar + rows.value.filter((r) => r.type === 'keluar').length
)
const totalCount = computed(() => masukCount.value + keluarCount.value)

const filteredRows = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return rows.value.filter((r) => {
    const matchesType = typeFilter.value === 'all' || r.type === typeFilter.value
    const matchesQuery =
      !q ||
      r.nama.toLowerCase().includes(q) ||
      r.nisn.toLowerCase().includes(q)
    return matchesType && matchesQuery
  })
})

const statusBadgeClass = (tone) => {
  if (tone === 'success') return 'bg-success-soft text-on-success-soft'
  if (tone === 'warning') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-primary-soft text-on-primary-soft'
}

const openModal = () => {
  draft.value = {
    type: 'masuk',
    nama: '',
    nisn: '',
    rombel: 'X MIPA 1',
    sekolahRaw: '',
  }
  modalOpen.value = true
}

const submitMutasi = () => {
  const isMasuk = draft.value.type === 'masuk'
  const sekolahFormatted = draft.value.sekolahRaw.trim()
    ? `${isMasuk ? 'Dari' : 'Ke'} ${draft.value.sekolahRaw.trim()}`
    : isMasuk ? 'Sekolah Asal' : 'Sekolah Tujuan'

  rows.value.unshift({
    id: Date.now(),
    tanggal: '28 Des 2026',
    nama: draft.value.nama,
    nisn: draft.value.nisn,
    type: draft.value.type,
    sekolah: sekolahFormatted,
    rombel: draft.value.rombel,
    statusLabel: isMasuk ? 'Dapodik Sinkron' : 'Surat Pindah Terbit',
    statusTone: isMasuk ? 'primary' : 'success',
    actionLabel: isMasuk ? 'Lihat Surat' : 'Cetak Surat',
  })

  modalOpen.value = false
  showToast('Data mutasi siswa berhasil dicatat & disinkronkan ke rombel')
}

const handleRowAction = (item) => {
  if (item.actionLabel === 'Lengkapi') {
    item.statusLabel = 'Dapodik Sinkron'
    item.statusTone = 'primary'
    item.actionLabel = 'Lihat Surat'
    showToast(`Berkas SKHN ${item.nama} ditandai lengkap.`)
    return
  }
  showToast(
    item.type === 'masuk'
      ? `Surat keterangan mutasi masuk ${item.nama} (PDF) dibuka.`
      : `Surat pindah ${item.nama} (PDF) dicetak.`
  )
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>