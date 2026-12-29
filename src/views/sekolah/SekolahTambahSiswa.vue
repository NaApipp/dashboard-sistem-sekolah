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
          1. Identitas Peserta Didik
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
              NISN (10 digit) <span class="text-error">*</span>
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
              Tanggal Lahir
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

          <div>
            <label for="siswa-agama" class="block font-label text-label-sm text-text-secondary mb-1">
              Agama
            </label>
            <select
              id="siswa-agama"
              v-model="form.agama"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="Islam">Islam</option>
              <option value="Kristen Protestan">Kristen Protestan</option>
              <option value="Katolik">Katolik</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddha">Buddha</option>
              <option value="Konghucu">Konghucu</option>
            </select>
          </div>

          <div>
            <label for="siswa-anak-ke" class="block font-label text-label-sm text-text-secondary mb-1">
              Anak ke- / Jumlah Saudara
            </label>
            <input
              id="siswa-anak-ke"
              v-model.trim="form.anak_ke"
              type="text"
              placeholder="Contoh: 1 dari 2 bersaudara"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>

          <div>
            <label for="siswa-status-keluarga" class="block font-label text-label-sm text-text-secondary mb-1">
              Status dalam Keluarga
            </label>
            <select
              id="siswa-status-keluarga"
              v-model="form.status_keluarga"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="Anak Kandung">Anak Kandung</option>
              <option value="Anak Tiri">Anak Tiri</option>
              <option value="Anak Angkat">Anak Angkat</option>
            </select>
          </div>

          <div class="sm:col-span-2 lg:col-span-3">
            <label for="siswa-alamat" class="block font-label text-label-sm text-text-secondary mb-1">
              Alamat Lengkap Tempat Tinggal
            </label>
            <input
              id="siswa-alamat"
              v-model.trim="form.alamat"
              type="text"
              placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
        </div>
      </section>

      <!-- 2. Riwayat Sekolah Asal -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          2. Riwayat Sekolah Asal (SMP / MTs / Sederajat)
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label for="sekolah-asal" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Sekolah Asal
            </label>
            <input
              id="sekolah-asal"
              v-model.trim="form.sekolah_asal"
              type="text"
              placeholder="Contoh: SMPN 1 Nusantara"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="no-ijazah" class="block font-label text-label-sm text-text-secondary mb-1">
              Tahun &amp; Nomor Ijazah SMP
            </label>
            <input
              id="no-ijazah"
              v-model.trim="form.nomor_ijazah"
              type="text"
              placeholder="Contoh: 2026 / DN-01/M-SMP/..."
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="no-skhun" class="block font-label text-label-sm text-text-secondary mb-1">
              Nomor SKHUN / Rata-rata Ujian
            </label>
            <input
              id="no-skhun"
              v-model.trim="form.nomor_skhun"
              type="text"
              placeholder="Contoh: SKHUN-9821 / 88.5"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
        </div>
      </section>

      <!-- 3. Orang Tua & Wali Murid -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          3. Keterangan Orang Tua &amp; Wali Murid
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label for="nama-ayah" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Ayah Kandung
            </label>
            <input
              id="nama-ayah"
              v-model.trim="form.nama_ayah"
              type="text"
              placeholder="Nama Lengkap Ayah"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="pekerjaan-ayah" class="block font-label text-label-sm text-text-secondary mb-1">
              Pekerjaan Ayah
            </label>
            <input
              id="pekerjaan-ayah"
              v-model.trim="form.pekerjaan_ayah"
              type="text"
              placeholder="PNS / Wiraswasta / Petani"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="nama-ibu" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Ibu Kandung
            </label>
            <input
              id="nama-ibu"
              v-model.trim="form.nama_ibu"
              type="text"
              placeholder="Nama Lengkap Ibu"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="pekerjaan-ibu" class="block font-label text-label-sm text-text-secondary mb-1">
              Pekerjaan Ibu
            </label>
            <input
              id="pekerjaan-ibu"
              v-model.trim="form.pekerjaan_ibu"
              type="text"
              placeholder="Ibu Rumah Tangga / Guru / Lainnya"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="siswa-wali" class="block font-label text-label-sm text-text-secondary mb-1">
              Nama Wali (Jika ada)
            </label>
            <input
              id="siswa-wali"
              v-model.trim="form.wali"
              type="text"
              placeholder="Nama Wali Murid"
              class="w-full bg-background border border-border rounded-md px-3.5 py-2.5 text-body-md text-text-primary focus:outline-none focus:border-primary"
            >
          </div>
          <div>
            <label for="siswa-hp-wali" class="block font-label text-label-sm text-text-secondary mb-1">
              No. HP / WhatsApp Orang Tua / Wali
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

      <!-- 4. Penempatan Kelas & Status -->
      <section class="space-y-4">
        <h2 class="font-headline text-title-md text-text-primary border-b border-border pb-2">
          4. Penempatan Rombel &amp; Status Akademik
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="siswa-kelas" class="block font-label text-label-sm text-text-secondary mb-1">
              Kelas / Rombel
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
              <option value="alumni">Lulus / Alumni</option>
            </select>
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
  tempat_lahir: '',
  agama: 'Islam',
  anak_ke: '',
  status_keluarga: 'Anak Kandung',
  alamat: '',
  sekolah_asal: '',
  nomor_ijazah: '',
  nomor_skhun: '',
  nama_ayah: '',
  pekerjaan_ayah: '',
  nama_ibu: '',
  pekerjaan_ibu: '',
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
  const clean = String(dateStr).trim()
  if (/^\d{6}$/.test(clean)) return clean
  const parts = clean.split('-')
  if (parts.length === 3) {
    const [year, month, day] = parts
    const dmy = `${day}${month}${year.slice(-2)}`
    if (/^\d{6}$/.test(dmy)) return dmy
  }
  const digits = clean.replace(/\D/g, '')
  if (digits.length >= 6) return digits.slice(0, 6)
  return '010108'
}

async function saveSiswa() {
  submitting.value = true
  errorMessage.value = ''
  try {
    const formattedDob = formatDateToDDMMYY(form.tanggal_lahir)
    if (!formattedDob || !/^\d{6}$/.test(formattedDob)) {
      throw new Error('tanggal_lahir wajib berformat ddmmyy (6 digit angka).')
    }
    const payload = {
      nisn: form.nisn,
      name: form.name,
      gender: form.gender,
      status: form.status,
      tanggal_lahir: formattedDob,
      classId: form.kelasId || undefined,
      birthPlace: form.tempat_lahir || undefined,
      religion: form.agama || undefined,
      childOrder: form.anak_ke ? Number(String(form.anak_ke).replace(/\D/g, '')) || undefined : undefined,
      familyStatus: form.status_keluarga || undefined,
      address: form.alamat || undefined,
      phone: form.hp_wali || undefined,
      previousEducation: form.sekolah_asal ? { schoolName: form.sekolah_asal, certificateNumber: form.nomor_ijazah, skhunNumber: form.nomor_skhun } : undefined,
      parents: (form.nama_ayah || form.nama_ibu) ? { fatherName: form.nama_ayah, fatherOccupation: form.pekerjaan_ayah, motherName: form.nama_ibu, motherOccupation: form.pekerjaan_ibu } : undefined,
      guardian: form.wali ? { name: form.wali, phone: form.hp_wali } : undefined,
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