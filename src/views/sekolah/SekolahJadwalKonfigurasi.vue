<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1 self-start">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="activeTab = tab.id"
        :class="activeTab === tab.id
          ? 'bg-surface text-text-primary shadow-sm'
          : 'text-on-surface-subtle hover:text-text-primary'"
        class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
      >
        {{ tab.label }}
      </button>
    </div>

    <section v-if="activeTab === 'kode-guru'" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">
            Sistem Kode Guru &amp; Penugasan Mengajar
          </h2>
          <p class="font-body text-body-sm text-text-secondary">
            Kode guru tampil otomatis di seluruh grid jadwal dan portal publik.
          </p>
        </div>
        <button
          type="button"
          @click="generateTeacherCode"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors"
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
              <tr v-for="teacher in teachers" :key="teacher.code" class="hover:bg-surface-subtle/40 transition-colors">
                <td class="px-4 py-3 font-mono font-medium text-primary whitespace-nowrap">{{ teacher.code }}</td>
                <td class="px-4 py-3 font-medium text-text-primary">{{ teacher.name }}</td>
                <td class="px-4 py-3 text-text-primary">{{ teacher.subject }}</td>
                <td class="px-4 py-3 text-text-secondary whitespace-nowrap">{{ teacher.availability }}</td>
                <td class="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    @click="showToast(`Edit kode ${teacher.code}`)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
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

    <section v-if="activeTab === 'jam-pelajaran'" class="flex flex-col gap-gutter-md">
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
          @click="showToast('Pengaturan jam pelajaran disimpan')"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors"
        >
          Simpan Konfigurasi
        </button>
      </div>

      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-3">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-border font-body text-body-sm">
          <div class="p-3 rounded-lg bg-surface-subtle">
            <span class="font-label text-label-sm text-on-surface-subtle">Jam ke-1</span>
            <p class="font-mono text-text-primary mt-1">07:00 – 07:45</p>
          </div>
          <div class="p-3 rounded-lg bg-surface-subtle">
            <span class="font-label text-label-sm text-on-surface-subtle">Jam ke-2</span>
            <p class="font-mono text-text-primary mt-1">07:45 – 08:30</p>
          </div>
          <div class="p-3 rounded-lg bg-warning-soft">
            <span class="font-label text-label-sm text-on-warning-soft">Istirahat Pagi</span>
            <p class="font-mono text-on-warning-soft mt-1">08:30 – 09:00</p>
          </div>
          <div class="p-3 rounded-lg bg-surface-subtle">
            <span class="font-label text-label-sm text-on-surface-subtle">Jam ke-3</span>
            <p class="font-mono text-text-primary mt-1">09:00 – 09:45</p>
          </div>
          <div class="p-3 rounded-lg bg-surface-subtle">
            <span class="font-label text-label-sm text-on-surface-subtle">Jam ke-4</span>
            <p class="font-mono text-text-primary mt-1">09:45 – 10:30</p>
          </div>
          <div class="p-3 rounded-lg bg-accent-soft">
            <span class="font-label text-label-sm text-on-accent-soft">Jadwal Khusus Jumat</span>
            <p class="font-mono text-on-accent-soft mt-1">07:00 – 11:15 (35 mnt/JP)</p>
          </div>
        </div>
      </article>
    </section>

    <section v-if="activeTab === 'konflik'" class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Daftar Konflik &amp; Peringatan Penjadwalan
      </h2>
      <div class="flex flex-col gap-3">
        <article class="p-4 rounded-xl bg-surface border border-error flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span class="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm">
              Konflik Guru (Merah)
            </span>
            <p class="font-medium text-text-primary mt-1">
              GR003 — Budi Santoso, S.Pd. bentrok antara XI IPA 2 dan X IPA 1 (Jumat, 07:00–07:45)
            </p>
          </div>
          <router-link
            :to="tenantPath('/sekolah/jadwal')"
            class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shrink-0 text-center"
          >
            Perbaiki di Grid
          </router-link>
        </article>

        <article class="p-4 rounded-xl bg-surface border border-warning flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
              Peringatan Mapel (Kuning)
            </span>
            <p class="font-medium text-text-primary mt-1">
              GR002 — Siti Aminah, S.Pd. ditugaskan mengajar Biologi di XI IPA 2 (Selasa, 09:00–09:45)
            </p>
          </div>
          <router-link
            :to="tenantPath('/sekolah/jadwal')"
            class="px-3 py-1.5 rounded-md border border-border font-label text-label-sm shrink-0 text-center hover:bg-surface-subtle"
          >
            Tinjau
          </router-link>
        </article>
      </div>
    </section>

    <section v-if="activeTab === 'publikasi'" class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Alur Publikasi &amp; Persetujuan Jadwal
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
        <div class="p-4 rounded-xl bg-surface border border-primary shadow-sm">
          <span class="font-label text-label-sm text-primary">1. Draft (Saat Ini)</span>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            TU menyusun dan memvalidasi konflik.
          </p>
        </div>
        <div class="p-4 rounded-xl bg-surface border border-border">
          <span class="font-label text-label-sm text-text-secondary">2. Dalam Peninjauan</span>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            Menunggu persetujuan Wakasek/Kepsek.
          </p>
        </div>
        <div class="p-4 rounded-xl bg-surface border border-border">
          <span class="font-label text-label-sm text-text-secondary">3. Dipublikasikan</span>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            Tampil di Portal Publik /jadwal-sekolah.
          </p>
        </div>
        <div class="p-4 rounded-xl bg-surface border border-border">
          <span class="font-label text-label-sm text-text-secondary">4. Diarsipkan</span>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            Jadwal semester sebelumnya.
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
            @click="showToast('Jadwal diajukan untuk peninjauan Kepala Sekolah')"
            class="px-4 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer hover:bg-surface-subtle transition-colors"
          >
            Ajukan Review
          </button>
          <button
            type="button"
            @click="showToast('Jadwal resmi dipublikasikan ke /jadwal-sekolah')"
            class="px-4 py-2 rounded-md bg-success text-on-primary font-label text-label-sm cursor-pointer hover:bg-success/90 transition-colors"
          >
            Publikasikan Sekarang
          </button>
        </div>
      </div>
    </section>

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
import { ref, onBeforeUnmount } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'

const tabs = [
  { id: 'kode-guru', label: 'Kode & Tugas Guru' },
  { id: 'jam-pelajaran', label: 'Jam Pelajaran & Istirahat' },
  { id: 'konflik', label: 'Manajemen Konflik (2)' },
  { id: 'publikasi', label: 'Alur Publikasi Jadwal' },
]

const activeTab = ref('kode-guru')
const nextCodeSeq = ref(5)

const teachers = ref([
  { code: 'GR001', name: 'Ahmad Fauzi, S.Pd.', subject: 'Bahasa Indonesia', availability: 'Senin – Sabtu' },
  { code: 'GR002', name: 'Siti Aminah, S.Pd.', subject: 'Fisika Terapan', availability: 'Senin – Jumat' },
  { code: 'GR003', name: 'Budi Santoso, S.Pd.', subject: 'Kimia', availability: 'Senin – Sabtu' },
  { code: 'GR004', name: 'Ratna Dewi, S.Pd.', subject: 'Matematika Wajib & Peminatan', availability: 'Senin – Jumat' },
])

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const generateTeacherCode = () => {
  const code = `GR${String(nextCodeSeq.value).padStart(3, '0')}`
  nextCodeSeq.value += 1
  showToast(`Kode guru baru digenerate otomatis (${code})`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>