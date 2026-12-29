<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div>
      <h1 class="font-headline text-headline-md text-text-primary">Pusat Laporan Administrasi Sekolah</h1>
      <p class="font-body text-body-md text-text-secondary">
        Unduh laporan resmi Dapodik, rekap kehadiran, dan statistik akademik dalam format Excel (.xlsx) atau PDF.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
      <article
        v-for="report in reports"
        :key="report.id"
        class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-4"
      >
        <div>
          <span :class="badgeClass(report.variant)" class="px-2.5 py-0.5 rounded-full font-label text-label-sm">
            {{ report.category }}
          </span>
          <h2 class="font-headline text-title-md text-text-primary mt-2">{{ report.title }}</h2>
          <p class="text-body-sm text-text-secondary mt-1">{{ report.description }}</p>
        </div>

        <button
          type="button"
          :disabled="downloadingId === report.id"
          @click="triggerDownload(report)"
          class="w-full py-2 rounded-md border border-border hover:bg-surface-subtle disabled:opacity-60 font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          {{ downloadingId === report.id ? 'Menyiapkan berkas...' : report.actionLabel }}
        </button>
      </article>
    </div>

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
import { ref, onBeforeUnmount } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'

const reports = ref([
  {
    id: 'dapodik-siswa',
    category: 'Dapodik',
    variant: 'primary',
    title: 'Rekap Data Induk Siswa',
    description: '1.428 siswa aktif lengkap dengan NISN, rombel, dan wali murid.',
    actionLabel: 'Unduh Excel (.xlsx)',
    fileName: 'Laporan_Siswa_2026.xlsx',
  },
  {
    id: 'gtk-beban',
    category: 'GTK',
    variant: 'accent',
    title: 'Laporan Beban Mengajar Guru',
    description: 'Rekap JP mingguan 78 guru dan 16 staf tata usaha.',
    actionLabel: 'Unduh Excel (.xlsx)',
    fileName: 'Laporan_GTK_2026.xlsx',
  },
  {
    id: 'akademik-kehadiran',
    category: 'Akademik',
    variant: 'success',
    title: 'Laporan Kehadiran Semester',
    description: 'Persentase hadir, izin, sakit, dan alfa seluruh kelas.',
    actionLabel: 'Unduh PDF',
    fileName: 'Laporan_Kehadiran_2026.pdf',
  },
])

const downloadingId = ref(null)
const toast = ref({ visible: false, message: '' })
let toastTimer = null
let downloadTimer = null

const badgeClass = (variant) => {
  if (variant === 'accent') return 'bg-accent-soft text-on-accent-soft'
  if (variant === 'success') return 'bg-success-soft text-on-success-soft'
  return 'bg-primary-soft text-on-primary-soft'
}

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const triggerDownload = (report) => {
  downloadingId.value = report.id
  showToast(`Mengunduh ${report.fileName}`)
  if (downloadTimer) clearTimeout(downloadTimer)
  downloadTimer = setTimeout(() => {
    downloadingId.value = null
  }, 800)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
  if (downloadTimer) clearTimeout(downloadTimer)
})
</script>