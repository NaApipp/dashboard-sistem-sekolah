<template>
  <div class="flex flex-col gap-gutter-lg max-w-5xl mx-auto w-full">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 font-body text-label-sm text-text-secondary mb-2">
          <router-link :to="tenantPath('/sekolah/guru')" class="hover:text-primary transition-colors">
            Guru &amp; Staf
          </router-link>
          <ChevronRight class="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
          <span class="text-text-primary font-medium">Tambah Guru &amp; Staf</span>
        </nav>
        <router-link
          :to="tenantPath('/sekolah/guru')"
          class="inline-flex items-center gap-1.5 text-label-sm text-on-surface-subtle hover:text-primary mb-1 transition-colors"
        >
          <ArrowLeft class="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Direktori Guru &amp; Staf</span>
        </router-link>
        <h1 class="font-headline text-headline-md text-text-primary tracking-tight">
          Tambah Data Guru &amp; Staf Baru
        </h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Daftarkan pendidik atau tenaga kependidikan baru beserta bidang ajar, beban jam, dan akun login SIMS.
        </p>
      </div>

      <router-link
        :to="{ path: tenantPath('/sekolah/impor-excel'), hash: '#guru' }"
        class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary self-start sm:self-center shrink-0 transition-colors"
      >
        <FileSpreadsheet class="w-4 h-4 text-primary" aria-hidden="true" />
        <span>Impor Banyak via Excel</span>
      </router-link>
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
      @submit.prevent="saveGuru"
      class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-lg"
    >
      <!-- 1. Identitas Pendidik / Staf -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          1. Identitas Pendidik / Staf
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label for="guru-nama" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Lengkap &amp; Gelar <span class="text-error">*</span>
            </label>
            <input
              id="guru-nama"
              v-model.trim="form.nama"
              type="text"
              required
              placeholder="Contoh: Dimas Saputra, S.Pd"
              class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
            >
          </div>

          <div>
            <label for="guru-nip" class="block font-label text-label-sm text-text-secondary mb-1">
              NIP / NUPTK (Username) <span class="text-error">*</span>
            </label>
            <input
              id="guru-nip"
              v-model.trim="form.nip"
              type="text"
              required
              placeholder="18 digit NIP"
              class="w-full rounded-md border-border font-mono text-body-sm focus:border-primary focus:ring-primary"
            >
          </div>

          <div>
            <label for="guru-tanggal-lahir" class="block font-label text-label-sm text-text-secondary mb-1">
              Tanggal Lahir <span class="text-error">*</span>
            </label>
            <input
              id="guru-tanggal-lahir"
              v-model="form.tanggalLahir"
              type="date"
              required
              class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
            >
          </div>

          <div>
            <label for="guru-email" class="block font-label text-label-sm text-text-secondary mb-1">
              Email Sekolah
            </label>
            <input
              id="guru-email"
              v-model.trim="form.email"
              type="email"
              placeholder="nama@sman1nusantara.sch.id"
              class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
            >
          </div>

          <div>
            <label for="guru-status" class="block font-label text-label-sm text-text-secondary mb-1">
              Status Kepegawaian
            </label>
            <select
              id="guru-status"
              v-model="form.statusKepegawaian"
              class="w-full rounded-md border-border text-body-sm"
            >
              <option value="ASN / PNS">ASN / PNS</option>
              <option value="PPPK">PPPK</option>
              <option value="Guru Tetap Yayasan">Guru Tetap Yayasan</option>
              <option value="Staf Tata Usaha">Staf Tata Usaha</option>
            </select>
          </div>

          <div>
            <label for="guru-hp" class="block font-label text-label-sm text-text-secondary mb-1">
              No. HP / WhatsApp
            </label>
            <input
              id="guru-hp"
              v-model.trim="form.hp"
              type="tel"
              placeholder="+62 812-xxxx-xxxx"
              class="w-full rounded-md border-border text-body-sm"
            >
          </div>
        </div>
      </section>

      <!-- 2. Penugasan Mengajar & Wali Kelas -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          2. Penugasan Mengajar &amp; Wali Kelas
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label for="guru-mapel" class="block font-label text-label-sm text-text-secondary mb-1">
              Mata Pelajaran Utama <span class="text-error">*</span>
            </label>
            <select
              id="guru-mapel"
              v-model="form.subjectId"
              required
              class="w-full rounded-md border-border text-body-sm"
            >
              <option value="">Pilih Mata Pelajaran</option>
              <option v-for="m in mapelList" :key="m.id || m._id" :value="m.id || m._id">
                {{ m.name || m.nama }}
              </option>
            </select>
          </div>

          <div>
            <label for="guru-jp" class="block font-label text-label-sm text-text-secondary mb-1">
              Beban Jam (JP/Minggu)
            </label>
            <input
              id="guru-jp"
              v-model.number="form.bebanJam"
              type="number"
              min="0"
              max="60"
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>

          <div>
            <label for="guru-walikelas" class="block font-label text-label-sm text-text-secondary mb-1">
              Penugasan Wali Kelas
            </label>
            <select
              id="guru-walikelas"
              v-model="form.waliKelas"
              class="w-full rounded-md border-border text-body-sm"
            >
              <option value="">Bukan Wali Kelas</option>
              <option value="X IPA 1">X IPA 1</option>
              <option value="XI IPA 2">XI IPA 2</option>
              <option value="XII IPS 1">XII IPS 1</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Opsi Akun Otomatis -->
      <div class="p-4 rounded-xl bg-surface-subtle border border-border flex items-start gap-3">
        <input
          id="auto-akun-guru"
          v-model="form.autoAkun"
          type="checkbox"
          class="mt-1 rounded border-border text-primary focus:ring-primary"
        >
        <label for="auto-akun-guru" class="text-body-sm cursor-pointer">
          <span class="block font-label text-label-md text-text-primary">
            Buat Akun Portal Guru Secara Otomatis
          </span>
          <span class="text-on-surface-subtle">
            Username menggunakan <strong class="text-text-primary">NIP</strong> dan password awal menggunakan <strong class="text-text-primary">2 digit terakhir NIP + tanggal lahir (DDMMYYYY)</strong>.
          </span>
          <span
            v-if="form.autoAkun && initialPasswordPreview"
            class="block mt-1 font-mono text-mono-sm text-primary"
          >
            Preview password awal: {{ initialPasswordPreview }}
          </span>
        </label>
      </div>

      <!-- Tombol Aksi -->
      <div class="flex items-center justify-end gap-3 pt-2 border-t border-border">
        <router-link
          :to="tenantPath('/sekolah/guru')"
          class="px-4 py-2 rounded-md border border-border font-label text-label-md text-text-primary hover:bg-surface-subtle transition-colors"
        >
          Batal
        </router-link>
        <button
          type="submit"
          :disabled="submitting"
          class="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-md disabled:opacity-60 cursor-pointer transition-colors"
        >
          <Save class="w-4 h-4" aria-hidden="true" />
          <span>{{ submitting ? 'Menyimpan...' : 'Simpan Data Guru' }}</span>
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
import { reactive, ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronRight, ArrowLeft, FileSpreadsheet, Save, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { createGuru } from '../../services/api/guru'
import { getMapelList } from '../../services/api/mapel'

const router = useRouter()
const submitting = ref(false)
const errorMessage = ref('')
const mapelList = ref([])

const form = reactive({
  nama: '',
  nip: '',
  tanggalLahir: '',
  email: '',
  statusKepegawaian: 'ASN / PNS',
  hp: '',
  subjectId: '',
  bebanJam: 24,
  waliKelas: '',
  autoAkun: true,
})

onMounted(async () => {
  try {
    const res = await getMapelList({ limit: 100 })
    mapelList.value = Array.isArray(res) ? res : (res?.data || res?.items || [])
    if (mapelList.value.length > 0) {
      form.subjectId = mapelList.value[0].id || mapelList.value[0]._id || ''
    }
  } catch (e) {
    mapelList.value = []
  }
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const initialPasswordPreview = computed(() => {
  const digitsNip = form.nip.replace(/\D/g, '')
  const parts = form.tanggalLahir.split('-')
  if (digitsNip.length < 2 || parts.length !== 3) return ''
  return `${digitsNip.slice(-2)}${parts[2]}${parts[1]}${parts[0]}`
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

async function saveGuru() {
  submitting.value = true
  errorMessage.value = ''
  try {
    const selectedSub = form.subjectId ? [String(form.subjectId).trim()] : []
    const validSubjectIds = selectedSub.filter(id => /^[a-f\d]{24}$/i.test(id))
    if (validSubjectIds.length === 0) {
      throw new Error('Pilih mata pelajaran utama yang valid (Format ID MongoDB ObjectId).')
    }
    const payload = {
      nip: form.nip,
      email: form.email || `${form.nip}@sman1nusantara.sch.id`,
      name: form.nama,
      subjectIds: validSubjectIds,
      tanggal_lahir: formatDateToDDMMYY(form.tanggalLahir),
    }
    await createGuru(payload)
    showToast('Data guru berhasil disimpan.')
    router.push(tenantPath('/sekolah/guru'))
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal menyimpan data guru.'
  } finally {
    submitting.value = false
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
