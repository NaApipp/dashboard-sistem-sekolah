<template>
  <div class="flex flex-col gap-gutter-lg max-w-5xl mx-auto w-full">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary mb-2">
          <router-link :to="tenantPath('/sekolah/siswa')" class="hover:text-primary transition-colors">
            Data Siswa
          </router-link>
          <ChevronRight class="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
          <span class="text-text-primary font-medium">Tambah Siswa Baru</span>
        </nav>
        <h1 class="font-headline text-headline-md text-text-primary tracking-tight">
          Tambah Data Siswa Baru
        </h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Lengkapi biodata siswa, penempatan rombel, dan data wali murid. Akun portal siswa dapat dibuat otomatis.
        </p>
      </div>
      <div class="flex items-center gap-2 self-start sm:self-center shrink-0">
        <router-link
          :to="tenantPath('/sekolah/impor-excel')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors"
        >
          <FileSpreadsheet class="w-4 h-4 text-primary" aria-hidden="true" />
          <span>Impor Excel</span>
        </router-link>
        <router-link
          :to="tenantPath('/sekolah/siswa')"
          class="inline-flex items-center gap-2 px-4 py-2 bg-surface border border-border text-text-primary rounded-md font-label text-label-md hover:bg-surface-subtle transition-colors shadow-sm"
        >
          <ArrowLeft class="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </router-link>
      </div>
    </div>

    <!-- Error Banner -->
    <div
      v-if="errorMessage"
      role="alert"
      class="bg-error/10 border border-error/20 rounded-lg p-4 text-error text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Form Card -->
    <form
      @submit.prevent="saveSiswa"
      class="bg-surface border border-border rounded-xl shadow-sm p-gutter-lg flex flex-col gap-gutter-lg"
    >
      <!-- 1. Identitas Siswa -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          1. Identitas Siswa
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label for="siswa-nama" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Lengkap Siswa <span class="text-error">*</span>
            </label>
            <input
              id="siswa-nama"
              v-model.trim="form.name"
              type="text"
              required
              placeholder="Contoh: Nadia Putri"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-nisn" class="block font-label text-label-sm text-text-secondary mb-1">
              NISN (Username Login) <span class="text-error">*</span>
            </label>
            <input
              id="siswa-nisn"
              v-model.trim="form.nisn"
              type="text"
              required
              maxlength="10"
              placeholder="10 digit NISN"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 font-mono text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-nis" class="block font-label text-label-sm text-text-secondary mb-1">
              NIS Sekolah
            </label>
            <input
              id="siswa-nis"
              v-model.trim="form.nis"
              type="text"
              placeholder="Contoh: 20260101"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 font-mono text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-tempat-lahir" class="block font-label text-label-sm text-text-secondary mb-1">
              Tempat Lahir
            </label>
            <input
              id="siswa-tempat-lahir"
              v-model.trim="form.tempat_lahir"
              type="text"
              placeholder="Contoh: Pati"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-tanggal-lahir" class="block font-label text-label-sm text-text-secondary mb-1">
              Tanggal Lahir (ddmmyy atau date)
            </label>
            <input
              id="siswa-tanggal-lahir"
              v-model="form.tanggal_lahir"
              type="date"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-jk" class="block font-label text-label-sm text-text-secondary mb-1">
              Jenis Kelamin <span class="text-error">*</span>
            </label>
            <select
              id="siswa-jk"
              v-model="form.gender"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>
        </div>
      </section>

      <!-- 2. Penempatan Kelas & Wali Murid -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          2. Penempatan Kelas &amp; Wali Murid
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label for="siswa-kelas" class="block font-label text-label-sm text-text-secondary mb-1">
              Kelas / Rombel (Opsional / Enrollment)
            </label>
            <select
              id="siswa-kelas"
              v-model="form.kelasId"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="">-- Pilih Kelas --</option>
              <option v-for="k in availableClasses" :key="k.id" :value="k.id">
                {{ k.name || k.nama }}
              </option>
            </select>
          </div>

          <div>
            <label for="siswa-status" class="block font-label text-label-sm text-text-secondary mb-1">
              Status Keaktifan <span class="text-error">*</span>
            </label>
            <select
              id="siswa-status"
              v-model="form.status"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>

          <div>
            <label for="siswa-wali" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Orang Tua / Wali
            </label>
            <input
              id="siswa-wali"
              v-model.trim="form.wali"
              type="text"
              placeholder="Contoh: Bpk. Joko Santoso"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-hp-wali" class="block font-label text-label-sm text-text-secondary mb-1">
              No. HP / WhatsApp Wali
            </label>
            <input
              id="siswa-hp-wali"
              v-model.trim="form.hp_wali"
              type="tel"
              placeholder="+62 812-xxxx-xxxx"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
        </div>
      </section>

      <!-- Opsi Akun Otomatis -->
      <div class="p-4 rounded-xl bg-surface-subtle border border-border flex items-start gap-3">
        <div class="text-body-sm">
          <span class="block font-label text-label-md text-text-primary">
            Informasi Format API Siswa
          </span>
          <span class="text-on-surface-subtle">
            Data dikirim sesuai spesifikasi API SIMS (`nisn`, `name`, `gender` "L"/"P", `status` "active"/"inactive", `tanggal_lahir` 6 digit ddmmyy).
          </span>
        </div>
      </div>

      <!-- Tombol Aksi -->
      <div class="flex items-center justify-end gap-3 pt-4 border-t border-border">
        <router-link
          :to="tenantPath('/sekolah/siswa')"
          class="px-5 py-2.5 border border-border rounded-md font-label text-label-md text-text-secondary hover:bg-surface-subtle transition-colors"
        >
          Batal
        </router-link>
        <button
          type="submit"
          :disabled="submitting"
          class="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-md font-label text-label-md hover:bg-primary/90 disabled:opacity-50 cursor-pointer transition-colors"
        >
          <Save class="w-4 h-4" aria-hidden="true" />
          <span>{{ submitting ? 'Menyimpan...' : 'Simpan Data Siswa' }}</span>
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
import { reactive, ref, onBeforeUnmount, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronRight, ArrowLeft, FileSpreadsheet, Save, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { createSiswa } from '../../services/api/siswa'
import { getKelasList } from '../../services/api/kelas'

const router = useRouter()
const submitting = ref(false)
const errorMessage = ref('')
const availableClasses = ref([])

const form = reactive({
  name: '',
  nisn: '',
  gender: 'L',
  status: 'active',
  tanggal_lahir: '',
  kelasId: '',
  nis: '',
  tempat_lahir: '',
  wali: '',
  hp_wali: '',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

onMounted(async () => {
  try {
    const res = await getKelasList()
    availableClasses.value = Array.isArray(res) ? res : (res?.data || [])
  } catch (e) {
    console.error('Gagal memuat daftar kelas:', e)
  }
})

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

function formatDateToDDMMYY(dateStr) {
  if (!dateStr) return undefined
  const parts = dateStr.split('-')
  if (parts.length !== 3) return dateStr
  const [year, month, day] = parts
  return `${day}${month}${year.slice(-2)}`
}

async function saveSiswa() {
  submitting.value = true
  errorMessage.value = ''
  try {
    const payload = {
      nisn: form.nisn,
      name: form.name,
      gender: form.gender,
      status: form.status,
      tanggal_lahir: formatDateToDDMMYY(form.tanggal_lahir),
    }
    await createSiswa(payload)
    showToast('Data siswa baru berhasil disimpan.')
    router.push(tenantPath('/sekolah/siswa'))
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal menyimpan data siswa.'
  } finally {
    submitting.value = false
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>