<template>
  <div class="flex flex-col gap-gutter-lg max-w-4xl mx-auto w-full">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Profil &amp; Pengaturan Sekolah
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Identitas resmi sekolah untuk kop rapor, jadwal publik, dan portal autentikasi.
        </p>
      </div>
      <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-subtle border border-border self-start sm:self-center shrink-0">
        <Building2 class="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
        <span class="font-label text-label-sm text-text-primary font-mono">
          NPSN: {{ form.npsn || '-' }}
        </span>
      </div>
    </div>

    <!-- Form Identitas Sekolah -->
    <form
      @submit.prevent="handleSubmit"
      class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm space-y-5"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label for="nama-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
            Nama Sekolah
          </label>
          <input
            id="nama-sekolah"
            v-model.trim="form.namaSekolah"
            type="text"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>

        <div>
          <label for="npsn-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
            NPSN
          </label>
          <input
            id="npsn-sekolah"
            v-model.trim="form.npsn"
            type="text"
            required
            inputmode="numeric"
            class="w-full rounded-md border-border font-mono text-body-sm text-text-primary"
          >
        </div>

        <div>
          <label for="kepala-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
            Kepala Sekolah
          </label>
          <input
            id="kepala-sekolah"
            v-model.trim="form.kepalaSekolah"
            type="text"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>

        <div>
          <label for="email-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
            Email Resmi
          </label>
          <input
            id="email-sekolah"
            v-model.trim="form.emailResmi"
            type="email"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>

        <div class="sm:col-span-2">
          <label for="alamat-sekolah" class="block font-label text-label-sm text-text-secondary mb-1">
            Alamat Sekolah
          </label>
          <input
            id="alamat-sekolah"
            v-model.trim="form.alamat"
            type="text"
            required
            class="w-full rounded-md border-border text-body-sm text-text-primary"
          >
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-border">
        <button
          type="button"
          :disabled="!isDirty || isSaving"
          @click="resetForm"
          class="px-4 py-2 rounded-md border border-border font-label text-label-md text-text-secondary hover:bg-surface-subtle disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          Batalkan
        </button>
        <button
          type="submit"
          :disabled="isSaving"
          class="px-5 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm disabled:opacity-60 cursor-pointer transition-colors"
        >
          {{ isSaving ? 'Menyimpan...' : 'Simpan Pengaturan' }}
        </button>
      </div>
    </form>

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
import { Building2, CheckCircle2 } from 'lucide-vue-next'

const initialData = {
  namaSekolah: 'SMA Negeri 1 Nusantara',
  npsn: '20102544',
  kepalaSekolah: 'Drs. Hendro Wijaya, M.Pd',
  emailResmi: 'tu@sman1nusantara.sch.id',
  alamat: 'Jl. Pendidikan Raya No. 45, Jakarta Selatan',
}

const savedSnapshot = ref({ ...initialData })
const form = ref({ ...initialData })
const isSaving = ref(false)

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const isDirty = computed(() => {
  return (
    form.value.namaSekolah !== savedSnapshot.value.namaSekolah ||
    form.value.npsn !== savedSnapshot.value.npsn ||
    form.value.kepalaSekolah !== savedSnapshot.value.kepalaSekolah ||
    form.value.emailResmi !== savedSnapshot.value.emailResmi ||
    form.value.alamat !== savedSnapshot.value.alamat
  )
})

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const resetForm = () => {
  form.value = { ...savedSnapshot.value }
}

const handleSubmit = () => {
  isSaving.value = true
  savedSnapshot.value = { ...form.value }
  isSaving.value = false
  showToast('Pengaturan sekolah berhasil disimpan.')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>