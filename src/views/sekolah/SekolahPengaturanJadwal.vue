<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'

const route = useRoute()
const schoolSlug = computed(
  () => route.params.schoolSlug || route.params.tenantSlug || 'sma-testing'
)

const activeTab = ref('kode-guru') // 'kode-guru' | 'jam-pelajaran' | 'konflik' | 'publikasi'

const tabs = [
  { id: 'kode-guru', label: 'Kode & Tugas Guru' },
  { id: 'jam-pelajaran', label: 'Jam Pelajaran & Istirahat' },
  { id: 'konflik', label: 'Manajemen Konflik (2)' },
  { id: 'publikasi', label: 'Alur Publikasi Jadwal' },
]

const teacherCodes = ref([
  {
    kode: 'GR001',
    nama: 'Ahmad Fauzi, S.Pd.',
    mapel: 'Bahasa Indonesia',
    ketersediaan: 'Senin – Sabtu',
  },
  {
    kode: 'GR002',
    nama: 'Siti Aminah, S.Pd.',
    mapel: 'Fisika Terapan',
    ketersediaan: 'Senin – Jumat',
  },
  {
    kode: 'GR003',
    nama: 'Budi Santoso, S.Pd.',
    mapel: 'Kimia',
    ketersediaan: 'Senin – Sabtu',
  },
  {
    kode: 'GR004',
    nama: 'Ratna Dewi, S.Pd.',
    mapel: 'Matematika Wajib & Peminatan',
    ketersediaan: 'Senin – Jumat',
  },
])

const periodSlots = [
  { label: 'Jam ke-1', time: '07:00 – 07:45', tone: 'neutral' },
  { label: 'Jam ke-2', time: '07:45 – 08:30', tone: 'neutral' },
  { label: 'Istirahat Pagi', time: '08:30 – 09:00', tone: 'warning' },
  { label: 'Jam ke-3', time: '09:00 – 09:45', tone: 'neutral' },
  { label: 'Jam ke-4', time: '09:45 – 10:30', tone: 'neutral' },
  { label: 'Jadwal Khusus Jumat', time: '07:00 – 11:15 (35 mnt/JP)', tone: 'accent' },
]

const conflicts = [
  {
    badge: 'Konflik Guru (Merah)',
    badgeClass: 'bg-error text-on-error',
    borderClass: 'border-error',
    text: 'GR003 — Budi Santoso, S.Pd. bentrok antara XI IPA 2 dan X IPA 1 (Jumat, 07:00–07:45)',
    cta: 'Perbaiki di Grid',
    ctaClass: 'bg-primary text-on-primary',
  },
  {
    badge: 'Peringatan Mapel (Kuning)',
    badgeClass: 'bg-warning-soft text-on-warning-soft',
    borderClass: 'border-warning',
    text: 'GR002 — Siti Aminah, S.Pd. ditugaskan mengajar Biologi di XI IPA 2 (Selasa, 09:00–09:45)',
    cta: 'Tinjau',
    ctaClass: 'border border-border text-text-primary hover:bg-surface-subtle',
  },
]

const workflowSteps = [
  {
    title: '1. Draft (Saat Ini)',
    desc: 'TU menyusun dan memvalidasi konflik.',
    active: true,
  },
  {
    title: '2. Dalam Peninjauan',
    desc: 'Menunggu persetujuan Wakasek/Kepsek.',
    active: false,
  },
  {
    title: '3. Dipublikasikan',
    desc: 'Tampil di Portal Publik /jadwal-sekolah.',
    active: false,
  },
  {
    title: '4. Diarsipkan',
    desc: 'Jadwal semester sebelumnya.',
    active: false,
  },
]

const toast = ref({
  visible: false,
  message: '',
})
let toastTimer = null

function showToast(message) {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

function slotCardClass(tone) {
  if (tone === 'warning') return 'bg-warning-soft text-on-warning-soft'
  if (tone === 'accent') return 'bg-accent-soft text-on-accent-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

function slotTimeClass(tone) {
  if (tone === 'warning') return 'text-on-warning-soft'
  if (tone === 'accent') return 'text-on-accent-soft'
  return 'text-text-primary'
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Section Switcher -->
    <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1 self-start">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        :class="[
          'px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors duration-state-change',
          activeTab === tab.id
            ? 'bg-surface text-text-primary shadow-sm'
            : 'text-on-surface-subtle hover:text-text-primary',
        ]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- TAB 1: TEACHER CODE & ASSIGNMENT MANAGEMENT -->
    <section v-if="activeTab === 'kode-guru'" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 class="font-headline text-title-lg text-text-primary">
            Sistem Kode Guru &amp; Penugasan Mengajar
          </h1>
          <p class="font-body text-body-sm text-text-secondary">
            Kode guru tampil otomatis di seluruh grid jadwal dan portal publik.
          </p>
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
          @click="showToast('Kode guru baru digenerate otomatis (GR006)')"
        >
          Generate Kode Otomatis
        </button>
      </div>

      <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kode</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Guru</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran Diampu</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Ketersediaan</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="item in teacherCodes" :key="item.kode">
                <td class="px-4 py-3 font-mono text-mono-sm font-medium text-primary">{{ item.kode }}</td>
                <td class="px-4 py-3 font-medium text-text-primary">{{ item.nama }}</td>
                <td class="px-4 py-3">{{ item.mapel }}</td>
                <td class="px-4 py-3">{{ item.ketersediaan }}</td>
                <td class="px-4 py-3 text-right">
                  <button
                    type="button"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    @click="showToast(`Edit kode ${item.kode}`)"
                  >
                    Ubah Kode
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </section>

    <!-- TAB 2: LESSON PERIOD CONFIGURATION -->
    <section v-else-if="activeTab === 'jam-pelajaran'" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">
            Konfigurasi Jam Pelajaran &amp; Istirahat
          </h2>
          <p class="font-body text-body-sm text-text-secondary">
            Atur durasi per jam pelajaran, jam istirahat, hari aktif (Senin–Sabtu), dan jadwal khusus hari Jumat.
          </p>
        </div>
        <button
          type="button"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
          @click="showToast('Pengaturan jam pelajaran disimpan')"
        >
          Simpan Konfigurasi
        </button>
      </div>

      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 font-body text-body-sm">
          <div
            v-for="slot in periodSlots"
            :key="slot.label"
            :class="['p-3 rounded-lg', slotCardClass(slot.tone)]"
          >
            <span class="font-label text-label-sm">{{ slot.label }}</span>
            <p :class="['font-mono text-mono-sm mt-1 tabular-nums', slotTimeClass(slot.tone)]">
              {{ slot.time }}
            </p>
          </div>
        </div>
      </article>
    </section>

    <!-- TAB 3: SCHEDULING CONFLICT MANAGEMENT -->
    <section v-else-if="activeTab === 'konflik'" class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Daftar Konflik &amp; Peringatan Penjadwalan
      </h2>
      <div class="flex flex-col gap-3">
        <article
          v-for="item in conflicts"
          :key="item.badge"
          :class="[
            'p-4 rounded-xl bg-surface border flex flex-col sm:flex-row sm:items-center justify-between gap-3',
            item.borderClass,
          ]"
        >
          <div>
            <span :class="['px-2 py-0.5 rounded-full font-label text-label-sm', item.badgeClass]">
              {{ item.badge }}
            </span>
            <p class="font-medium text-text-primary mt-1.5">{{ item.text }}</p>
          </div>
          <RouterLink
            :to="`/${schoolSlug}/sekolah/jadwal`"
            :class="[
              'px-3 py-1.5 rounded-md font-label text-label-sm shrink-0 transition-colors duration-state-change',
              item.ctaClass,
            ]"
          >
            {{ item.cta }}
          </RouterLink>
        </article>
      </div>
    </section>

    <!-- TAB 4: SCHEDULE PUBLICATION WORKFLOW -->
    <section v-else class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Alur Publikasi &amp; Persetujuan Jadwal
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
        <div
          v-for="step in workflowSteps"
          :key="step.title"
          :class="[
            'p-4 rounded-xl bg-surface border',
            step.active ? 'border-primary shadow-sm' : 'border-border',
          ]"
        >
          <span
            :class="[
              'font-label text-label-sm',
              step.active ? 'text-primary' : 'text-text-secondary',
            ]"
          >
            {{ step.title }}
          </span>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            {{ step.desc }}
          </p>
        </div>
      </div>

      <div class="p-4 rounded-xl bg-surface border border-border flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="font-label text-label-md text-text-primary">
            Siap mempublikasikan jadwal TA 2026/2027?
          </p>
          <p class="font-body text-body-sm text-text-secondary">
            Setiap perubahan setelah publikasi memerlukan publikasi ulang.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="px-4 py-2 rounded-md border border-border hover:bg-surface-subtle font-label text-label-sm cursor-pointer transition-colors duration-state-change"
            @click="showToast('Jadwal diajukan untuk peninjauan Kepala Sekolah')"
          >
            Ajukan Review
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-md bg-success hover:bg-success/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors duration-state-change"
            @click="showToast('Jadwal resmi dipublikasikan ke /jadwal-sekolah')"
          >
            Publikasikan Sekarang
          </button>
        </div>
      </div>
    </section>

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
</template><template>
  <div class="flex flex-col gap-gutter-md max-w-7xl mx-auto w-full">
    <!-- Action Bar (selaras dengan SekolahLayout.vue) -->
    <div class="flex flex-wrap items-center justify-between gap-2 bg-surface border border-border rounded-xl px-gutter-md py-3 shadow-sm">
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
          Status: Draft • {{ conflictCount }} Konflik
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="openModal('modal-bulk')"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <Copy class="w-4 h-4" aria-hidden="true" />
          <span>Salin / Massal</span>
        </button>
        <button
          type="button"
          @click="openAssignForNew"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-sm cursor-pointer transition-colors"
        >
          <Plus class="w-4 h-4" aria-hidden="true" />
          <span>Tambah Jadwal</span>
        </button>
        <router-link
          :to="tenantPath('/sekolah/jadwal-konfigurasi')"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-on-secondary hover:bg-secondary/90 font-label text-label-sm transition-colors"
        >
          <Send class="w-4 h-4" aria-hidden="true" />
          <span>Ajukan Publikasi</span>
        </router-link>
      </div>
    </div>

    <!-- View Switcher + 7-Selector Scheduling Toolbar -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
          <button
            v-for="tab in viewTabs"
            :key="tab.value"
            type="button"
            @click="activeView = tab.value"
            :class="activeView === tab.value
              ? 'bg-surface text-text-primary shadow-sm'
              : 'text-on-surface-subtle hover:text-text-primary'"
            class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="flex items-center gap-3 font-label text-label-sm">
          <span class="inline-flex items-center gap-1 text-error">
            <span class="w-2.5 h-2.5 rounded-full bg-error"></span>{{ conflictCount }} Konflik
          </span>
          <span class="inline-flex items-center gap-1 text-warning">
            <span class="w-2.5 h-2.5 rounded-full bg-warning"></span>{{ warningCount }} Peringatan
          </span>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        <select v-model="filters.ta" aria-label="Tahun Ajaran" class="rounded-md border-border text-label-sm">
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
          <option>GR005 — Hendra Gunawan</option>
        </select>
        <select v-model="filters.mapel" aria-label="Pilih Mapel" class="rounded-md border-border text-label-sm">
          <option>Semua Mapel</option>
          <option>MTK Wajib</option>
          <option>B. Indonesia</option>
          <option>Fisika</option>
          <option>Kimia</option>
          <option>B. Inggris</option>
        </select>
        <select v-model="filters.ruang" aria-label="Pilih Ruang" class="rounded-md border-border text-label-sm">
          <option>Semua Ruang</option>
          <option>R.204</option>
          <option>Lab Fisika</option>
          <option>Lapangan</option>
        </select>
        <select v-model="filters.hari" aria-label="Pilih Hari" class="rounded-md border-border text-label-sm">
          <option>Senin – Sabtu</option>
          <option>Senin</option>
          <option>Selasa</option>
          <option>Rabu</option>
          <option>Kamis</option>
          <option>Jumat</option>
          <option>Sabtu</option>
        </select>
      </div>
    </div>

    <!-- PANEL A: WEEKLY TIMETABLE GRID -->
    <section v-if="activeView !== 'ringkasan'" class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-subtle">
        <div>
          <h2 class="font-headline text-title-md text-text-primary">{{ gridHeading }}</h2>
          <p class="font-body text-body-sm text-on-surface-subtle">
            Klik sel kosong untuk menambah jadwal, klik sel terisi untuk edit/pindah/duplikat, atau klik kode guru (GR001) untuk detail pengajar.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-mono-sm text-text-primary">
          {{ filledSlotsCount }} / 40 JP Terisi
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse min-w-[900px]">
          <thead class="sticky top-0 bg-surface-subtle border-b border-border">
            <tr>
              <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-32">Jam &amp; Waktu</th>
              <th v-for="day in visibleDays" :key="day" class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">
                {{ day }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <template v-for="row in scheduleRows" :key="row.id">
              <tr v-if="row.isBreak" class="bg-surface-subtle">
                <td class="px-3 py-2 border-r border-border">
                  <p class="font-label text-label-sm text-on-surface-subtle">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-on-surface-subtle tabular-nums">{{ row.time }}</p>
                </td>
                <td :colspan="visibleDays.length" class="px-3 py-2 text-center font-label text-label-sm text-on-surface-subtle tracking-wide">
                  {{ row.breakText }}
                </td>
              </tr>

              <tr v-else>
                <td class="px-3 py-2.5 bg-surface-subtle/50 border-r border-border">
                  <p class="font-label text-label-sm text-text-primary">{{ row.label }}</p>
                  <p class="font-mono text-mono-sm text-text-secondary tabular-nums">{{ row.time }}</p>
                </td>
                <td v-for="day in visibleDays" :key="day" class="p-1.5 align-top">
                  <div
                    v-if="row.slots[day]"
                    @click="openAssignForSlot(row, day, row.slots[day])"
                    :class="[
                      slotBoxClass(row.slots[day].variant),
                      isSlotDimmed(row.slots[day]) ? 'opacity-40' : '',
                    ]"
                    class="p-2 rounded-lg border cursor-pointer hover:shadow-sm transition-all"
                  >
                    <div class="flex items-center justify-between gap-1">
                      <span class="font-label text-label-sm truncate">{{ row.slots[day].title }}</span>
                      <button
                        type="button"
                        @click.stop="inspectTeacher(row.slots[day].code)"
                        :class="pillClass(row.slots[day].variant)"
                        class="px-1.5 py-0.5 rounded font-mono text-mono-sm shrink-0 cursor-pointer"
                      >
                        {{ row.slots[day].code }}
                      </button>
                    </div>
                    <p class="text-label-sm mt-1 truncate">{{ row.slots[day].room }}</p>
                  </div>

                  <button
                    v-else
                    type="button"
                    @click="openAssignForSlot(row, day, null)"
                    class="w-full h-14 rounded-lg border border-dashed border-border text-text-secondary hover:border-primary hover:text-primary font-label text-label-sm cursor-pointer transition-colors"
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
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Total Jam</span>
          <p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">1.482</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Guru Terjadwal</span>
          <p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">76 / 78</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Kelas Terjadwal</span>
          <p class="font-headline text-title-lg text-text-primary tabular-nums mt-1">40 / 42</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Jam Kosong</span>
          <p class="font-headline text-title-lg text-warning tabular-nums mt-1">24</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Konflik Guru</span>
          <p class="font-headline text-title-lg text-error tabular-nums mt-1">{{ conflictCount }}</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Utilisasi Ruang</span>
          <p class="font-headline text-title-lg text-primary tabular-nums mt-1">88%</p>
        </article>
        <article class="bg-surface border border-border rounded-xl p-3 shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Kelengkapan</span>
          <p class="font-headline text-title-lg text-success tabular-nums mt-1">94,2%</p>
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
      v-if="activeModal === 'modal-assign'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Atur Penugasan Jadwal</h2>
          <button
            type="button"
            @click="closeModal"
            aria-label="Tutup modal"
            class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div class="p-3 rounded-lg bg-warning-soft/50 border border-error flex items-start gap-2.5">
          <AlertTriangle class="w-4 h-4 text-error mt-0.5 shrink-0" aria-hidden="true" />
          <div class="font-body text-body-sm">
            <p class="font-label text-error">Konflik Guru Terdeteksi (Merah)</p>
            <p class="text-text-primary">
              <strong>GR003 — Budi Santoso, S.Pd.</strong> sudah terjadwal di kelas <strong>X IPA 1 (R.102)</strong> pada hari Jumat Jam ke-1 (07:00–07:45).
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
            <select v-model="assignForm.slotLabel" class="w-full rounded-md border-border text-body-sm">
              <option>Jumat • Jam ke-1 (07:00–07:45)</option>
              <option>Senin • Jam ke-1 (07:00–07:45)</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran</label>
            <select v-model="assignForm.mapel" class="w-full rounded-md border-border text-body-sm">
              <option>Kimia</option>
              <option>MTK Wajib</option>
              <option>B. Indonesia</option>
              <option>Fisika</option>
              <option>B. Inggris</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Guru &amp; Kode Otomatis</label>
            <select v-model="assignForm.guru" class="w-full rounded-md border-border text-body-sm">
              <option>GR003 — Budi Santoso, S.Pd.</option>
              <option>GR004 — Ratna Dewi, S.Pd.</option>
              <option>GR001 — Ahmad Fauzi, S.Pd.</option>
              <option>GR002 — Siti Aminah, S.Pd.</option>
              <option>GR005 — Hendra Gunawan, S.E.</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Ruang Kelas</label>
            <select v-model="assignForm.ruang" class="w-full rounded-md border-border text-body-sm">
              <option>R.204</option>
              <option>Lab Fisika</option>
              <option>Lapangan</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Mulai</label>
              <input v-model="assignForm.start" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Selesai</label>
              <input v-model="assignForm.end" type="time" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border">
          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="finishAssign('Jadwal diduplikasi ke hari berikutnya')"
              class="px-3 py-1.5 rounded-md border border-border font-label text-label-sm cursor-pointer hover:bg-surface-subtle"
            >
              Duplikat
            </button>
            <button
              type="button"
              @click="deleteCurrentSlot"
              class="px-3 py-1.5 rounded-md border border-error text-error font-label text-label-sm cursor-pointer hover:bg-warning-soft/30"
            >
              Hapus
            </button>
          </div>
          <button
            type="button"
            @click="saveSlotAssign"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer hover:bg-on-primary-soft"
          >
            Simpan Jadwal
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: BULK COPY BETWEEN CLASSES -->
    <div
      v-if="activeModal === 'modal-bulk'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Salin Jadwal Antar Kelas</h2>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Sumber</label>
            <select v-model="bulkForm.source" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 2</option>
              <option>X IPA 1</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label>
            <select v-model="bulkForm.target" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 3</option>
              <option>XII IPS 1</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button
            type="button"
            @click="closeModal"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            @click="finishBulkCopy"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer hover:bg-on-primary-soft"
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
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { Copy, Plus, Send, X, AlertTriangle, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'

const viewTabs = [
  { value: 'kelas', label: 'Jadwal Kelas' },
  { value: 'guru', label: 'Jadwal Guru' },
  { value: 'ruang', label: 'Jadwal Ruang' },
  { value: 'sekolah', label: 'Jadwal Sekolah' },
  { value: 'ringkasan', label: 'Ringkasan & Statistik' },
]

const allDays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

const activeView = ref('kelas')
const activeModal = ref(null)
const editingTarget = ref(null)

const filters = ref({
  ta: 'TA 2026/2027',
  semester: 'Semester Ganjil',
  kelas: 'XI IPA 2',
  guru: 'Semua Guru',
  mapel: 'Semua Mapel',
  ruang: 'Semua Ruang',
  hari: 'Senin – Sabtu',
})

const headings = {
  kelas: 'Jadwal Mingguan: Kelas XI IPA 2 (Ruang 204)',
  guru: 'Jadwal Mengajar Guru: GR004 — Ratna Dewi, S.Pd.',
  ruang: 'Jadwal Penggunaan Ruang: Ruang 204 (Utilisasi 90%)',
  sekolah: 'Jadwal Lintas Sekolah: Semua Rombel (42 Kelas)',
}

const gridHeading = computed(() => headings[activeView.value] || headings.kelas)

const visibleDays = computed(() => {
  if (filters.value.hari === 'Senin – Sabtu') return allDays
  return allDays.filter((d) => d === filters.value.hari)
})

const teacherNames = {
  GR001: 'GR001 — Ahmad Fauzi, S.Pd. (B. Indonesia)',
  GR002: 'GR002 — Siti Aminah, S.Pd. (Fisika)',
  GR003: 'GR003 — Budi Santoso, S.Pd. (Kimia)',
  GR004: 'GR004 — Ratna Dewi, S.Pd. (Matematika)',
  GR005: 'GR005 — Hendra Gunawan, S.E. (B. Inggris)',
}

const scheduleRows = ref([
  {
    id: 'p1',
    label: 'Jam ke-1',
    time: '07:00–07:45',
    isBreak: false,
    slots: {
      Senin: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Selasa: { title: 'B. Indonesia', code: 'GR001', room: 'R.204', variant: 'accent' },
      Rabu: { title: 'Fisika', code: 'GR002', room: 'Lab Fisika', variant: 'success' },
      Kamis: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Jumat: { title: 'Konflik: Kimia', code: 'GR003', room: 'Bentrok X IPA 1', variant: 'error' },
      Sabtu: null,
    },
  },
  {
    id: 'p2',
    label: 'Jam ke-2',
    time: '07:45–08:30',
    isBreak: false,
    slots: {
      Senin: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Selasa: { title: 'B. Indonesia', code: 'GR001', room: 'R.204', variant: 'accent' },
      Rabu: { title: 'Fisika', code: 'GR002', room: 'Lab Fisika', variant: 'success' },
      Kamis: null,
      Jumat: { title: 'B. Inggris', code: 'GR005', room: 'R.204', variant: 'accent' },
      Sabtu: null,
    },
  },
  {
    id: 'b1',
    label: 'Istirahat 1',
    time: '08:30–09:00',
    isBreak: true,
    breakText: 'ISTIRAHAT PAGI (30 MENIT)',
  },
  {
    id: 'p3',
    label: 'Jam ke-3',
    time: '09:00–09:45',
    isBreak: false,
    slots: {
      Senin: { title: 'Kimia', code: 'GR003', room: 'R.204', variant: 'success' },
      Selasa: { title: 'Biologi', code: 'GR002', room: 'Peringatan Mapel', variant: 'warning' },
      Rabu: { title: 'MTK Peminatan', code: 'GR004', room: 'R.204', variant: 'primary' },
      Kamis: { title: 'B. Inggris', code: 'GR005', room: 'R.204', variant: 'accent' },
      Jumat: { title: 'MTK Wajib', code: 'GR004', room: 'R.204', variant: 'primary' },
      Sabtu: { title: 'PJOK', code: 'GR001', room: 'Lapangan', variant: 'accent' },
    },
  },
])

const allSlots = computed(() =>
  scheduleRows.value
    .filter((r) => !r.isBreak)
    .flatMap((r) => Object.values(r.slots).filter(Boolean)),
)

const conflictCount = computed(() => allSlots.value.filter((s) => s.variant === 'error').length + 1)
const warningCount = computed(() => allSlots.value.filter((s) => s.variant === 'warning').length)
const filledSlotsCount = computed(() => 20 + allSlots.value.length)

const isSlotDimmed = (slot) => {
  const teacherFilterCode = filters.value.guru === 'Semua Guru' ? '' : filters.value.guru.split(' ')[0]
  if (teacherFilterCode && slot.code !== teacherFilterCode) return true
  if (filters.value.mapel !== 'Semua Mapel' && !slot.title.includes(filters.value.mapel)) return true
  if (filters.value.ruang !== 'Semua Ruang' && slot.room !== filters.value.ruang) return true
  return false
}

const assignForm = ref({
  kelas: 'XI IPA 2',
  slotLabel: 'Jumat • Jam ke-1 (07:00–07:45)',
  mapel: 'Kimia',
  guru: 'GR003 — Budi Santoso, S.Pd.',
  ruang: 'R.204',
  start: '07:00',
  end: '07:45',
})

const bulkForm = ref({
  source: 'XI IPA 2',
  target: 'XI IPA 3',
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

const slotBoxClass = (variant) => {
  if (variant === 'error') return 'bg-warning-soft border-error text-error'
  if (variant === 'warning') return 'bg-warning-soft border-warning text-on-warning-soft'
  if (variant === 'success') return 'bg-success-soft border-success/25 text-on-success-soft'
  if (variant === 'accent') return 'bg-accent-soft border-accent/30 text-on-accent-soft'
  return 'bg-primary-soft border-primary/25 text-on-primary-soft'
}

const pillClass = (variant) => {
  if (variant === 'error') return 'bg-error text-on-error'
  if (variant === 'warning') return 'bg-warning text-on-primary'
  if (variant === 'success') return 'bg-success text-on-primary'
  if (variant === 'accent') return 'bg-secondary text-on-secondary'
  return 'bg-primary text-on-primary'
}

const openModal = (id) => {
  activeModal.value = id
}

const closeModal = () => {
  activeModal.value = null
}

const openAssignForNew = () => {
  editingTarget.value = null
  assignForm.value = {
    kelas: filters.value.kelas,
    slotLabel: 'Senin • Jam ke-1 (07:00–07:45)',
    mapel: 'MTK Wajib',
    guru: 'GR004 — Ratna Dewi, S.Pd.',
    ruang: 'R.204',
    start: '07:00',
    end: '07:45',
  }
  activeModal.value = 'modal-assign'
}

const openAssignForSlot = (row, day, slot) => {
  editingTarget.value = { rowId: row.id, day }
  assignForm.value = {
    kelas: filters.value.kelas,
    slotLabel: `${day} • ${row.label} (${row.time})`,
    mapel: slot?.title?.replace(/^Konflik:\s*/, '') || 'MTK Wajib',
    guru: teacherNames[slot?.code] || 'GR004 — Ratna Dewi, S.Pd.',
    ruang: slot?.room && !slot.room.startsWith('Bentrok') ? slot.room : 'R.204',
    start: row.time.split('–')[0] || '07:00',
    end: row.time.split('–')[1] || '07:45',
  }
  activeModal.value = 'modal-assign'
}

const saveSlotAssign = () => {
  const code = assignForm.value.guru.split(' ')[0] || 'GR004'
  if (editingTarget.value) {
    const row = scheduleRows.value.find((r) => r.id === editingTarget.value.rowId)
    if (row && !row.isBreak) {
      row.slots[editingTarget.value.day] = {
        title: assignForm.value.mapel,
        code,
        room: assignForm.value.ruang,
        variant: 'primary',
      }
    }
  }
  finishAssign('Jadwal berhasil disimpan')
}

const deleteCurrentSlot = () => {
  if (editingTarget.value) {
    const row = scheduleRows.value.find((r) => r.id === editingTarget.value.rowId)
    if (row && !row.isBreak) {
      row.slots[editingTarget.value.day] = null
    }
  }
  finishAssign('Slot jadwal dihapus')
}

const inspectTeacher = (code) => {
  showToast(teacherNames[code] || code)
}

const finishAssign = (message) => {
  closeModal()
  showToast(message)
}

const finishBulkCopy = () => {
  closeModal()
  showToast(`Struktur jadwal ${bulkForm.value.source} disalin ke ${bulkForm.value.target}`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
