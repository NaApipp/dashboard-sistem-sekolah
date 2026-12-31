<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="font-display text-headline-md text-text-primary">Profil, Logo &amp; Visi Misi Sekolah</h1>
        <p class="font-body text-body-md text-text-secondary mt-1">
          Pilih sekolah target untuk mengambil dan memperbarui profil, logo sekolah, foto profil, visi, dan misi melalui API.
        </p>
      </div>
      <button
        @click="loadSelectedSchoolProfile"
        :disabled="apiLoading || !effectiveSlug"
        type="button"
        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-md text-text-primary transition-colors self-start sm:self-auto cursor-pointer disabled:opacity-60"
      >
        <RefreshCw class="w-4 h-4" :class="{ 'animate-spin': apiLoading }" />
        Muat Ulang Data
      </button>
    </div>

    <!-- School Selector Bar -->
    <div class="bg-surface rounded-xl border border-border p-4 sm:p-5 shadow-sm">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div :class="selectedPreset === '__custom__' ? 'md:col-span-5' : 'md:col-span-8'">
          <label class="block font-label text-label-sm text-text-secondary mb-1.5">Pilih Sekolah Target</label>
          <select
            v-model="selectedPreset"
            :disabled="schoolsLoading"
            class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-md font-medium text-text-primary focus:border-primary focus:ring-primary/20 disabled:opacity-60"
          >
            <option v-if="schoolsLoading && schoolOptions.length === 0" value="">
              Memuat daftar sekolah dari database...
            </option>
            <option v-for="opt in schoolOptions" :key="opt.slug" :value="opt.slug">
              {{ opt.label }} ({{ opt.slug }})
            </option>
            <option value="__custom__">+ Masukkan School Slug Manual...</option>
          </select>
        </div>

        <div v-if="selectedPreset === '__custom__'" class="md:col-span-4">
          <label class="block font-label text-label-sm text-text-secondary mb-1.5">School Slug Manual</label>
          <div class="flex gap-2">
            <input
              v-model="customSlug"
              type="text"
              placeholder="contoh: sma-testing"
              @keyup.enter="loadSelectedSchoolProfile"
              class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
            />
            <button
              @click="loadSelectedSchoolProfile"
              :disabled="apiLoading || !effectiveSlug"
              type="button"
              class="px-3.5 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm cursor-pointer shrink-0 disabled:opacity-60"
            >
              Ambil
            </button>
          </div>
        </div>

        <div class="md:col-span-4 flex items-center justify-between md:justify-end gap-3 px-3.5 py-2.5 rounded-lg bg-surface-subtle/60 border border-border">
          <div class="min-w-0">
            <div class="font-body text-[11px] text-text-secondary">Endpoint Aktif</div>
            <div class="font-mono text-mono-sm text-primary truncate">/api/v1/{{ effectiveSlug || '...' }}/school-profile</div>
          </div>
          <span
            class="px-2 py-0.5 rounded-full font-label text-[11px] shrink-0"
            :class="loadedSchoolId ? 'bg-success-soft text-on-success-soft' : 'bg-surface text-text-secondary border border-border'"
          >
            {{ loadedSchoolId ? 'Terhubung' : 'Belum Dimuat' }}
          </span>
        </div>
      </div>
    </div>

    <!-- Success Alert -->
    <div
      v-if="successMessage"
      class="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-success-soft text-on-success-soft border border-success/20 text-body-sm font-medium"
    >
      <span>{{ successMessage }}</span>
      <button @click="successMessage = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- API Error Alert -->
    <div
      v-if="apiError"
      class="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-error/10 text-error border border-error/20 text-body-sm font-medium"
    >
      <span>{{ apiError }}</span>
      <button @click="apiError = ''" type="button">
        <X class="w-4 h-4" />
      </button>
    </div>

    <!-- Main 2-Column Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left Form Sections -->
      <div class="lg:col-span-8 space-y-6">
        <!-- Section 1: Logo & Foto Profil Sekolah -->
        <section class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-5">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-title-md text-text-primary">1. Logo &amp; Foto Profil Sekolah</h2>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">
                Format `.jpg`, `.jpeg`, `.png`, `.webp` dengan ukuran maksimal 2 MB.
              </p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-primary-soft text-primary font-label text-label-sm">
              School Profile API
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Logo Sekolah -->
            <div class="p-4 rounded-xl border border-dashed border-border-strong bg-surface-subtle/30 flex items-center gap-4">
              <div class="w-14 h-14 rounded-xl border border-border bg-surface flex items-center justify-center shrink-0 overflow-hidden">
                <img v-if="form.logo_sekolah" :src="form.logo_sekolah" alt="Logo Sekolah" class="w-full h-full object-contain p-1" />
                <GraduationCap v-else class="w-6 h-6 text-primary" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="font-label text-label-sm text-text-primary">Logo Sekolah</div>
                <div class="font-mono text-[11px] text-text-secondary truncate">POST /school-profile/logo</div>
                <label class="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors">
                  <Upload class="w-3.5 h-3.5" />
                  {{ uploadingTarget === 'logo' ? 'Mengunggah...' : 'Unggah Logo' }}
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    class="hidden"
                    :disabled="apiLoading"
                    @change="handleApiFileUpload($event, 'logo')"
                  />
                </label>
              </div>
            </div>

            <!-- Foto Profil Sekolah -->
            <div class="p-4 rounded-xl border border-dashed border-border-strong bg-surface-subtle/30 flex items-center gap-4">
              <div class="w-14 h-14 rounded-xl border border-border bg-surface flex items-center justify-center shrink-0 overflow-hidden">
                <img v-if="form.fotoProfile" :src="form.fotoProfile" alt="Foto Profil Sekolah" class="w-full h-full object-cover" />
                <ImageIcon v-else class="w-6 h-6 text-text-secondary" />
              </div>
              <div class="min-w-0 flex-1">
                <div class="font-label text-label-sm text-text-primary">Foto Profil Sekolah</div>
                <div class="font-mono text-[11px] text-text-secondary truncate">POST /school-profile/foto</div>
                <label class="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-primary/30 bg-surface hover:bg-primary-soft text-primary font-label text-label-sm cursor-pointer transition-colors">
                  <Upload class="w-3.5 h-3.5" />
                  {{ uploadingTarget === 'foto' ? 'Mengunggah...' : 'Unggah Foto' }}
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    class="hidden"
                    :disabled="apiLoading"
                    @change="handleApiFileUpload($event, 'foto')"
                  />
                </label>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 2: Visi & Misi Sekolah -->
        <section class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-5">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-title-md text-text-primary">2. Visi &amp; Misi Sekolah</h2>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">
                Disimpan langsung ke tenant melalui <span class="font-mono">PUT /school-profile</span>.
              </p>
            </div>
            <span v-if="loadedSchoolId" class="font-mono text-mono-sm text-text-secondary">
              ID: {{ loadedSchoolId }}
            </span>
          </div>

          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1.5">Nama Sekolah (dari API)</label>
            <input
              :value="form.schoolName || '-'"
              type="text"
              disabled
              class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-subtle/60 text-body-sm text-text-primary font-medium"
            />
          </div>

          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1.5">Visi Sekolah</label>
            <input
              v-model="form.visi"
              type="text"
              placeholder="Menjadi sekolah unggul berkarakter."
              class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
            />
          </div>

          <div>
            <label class="block font-label text-label-sm text-text-primary mb-1.5">Misi Sekolah (satu misi per baris)</label>
            <textarea
              v-model="form.misiText"
              rows="4"
              placeholder="Meningkatkan mutu pembelajaran berbasis teknologi.&#10;Membentuk karakter siswa yang disiplin dan berakhlak."
              class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
            ></textarea>
          </div>
        </section>

        <!-- Section 3: Akun Admin Sekolah (TU) -->
        <section class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-5">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h2 class="font-display text-title-md text-text-primary">3. Akun Admin Sekolah (TU)</h2>
              <p class="font-body text-body-sm text-text-secondary mt-0.5">
                Buat akun Admin TU untuk sekolah terpilih melalui <span class="font-mono">POST /accounts/admin</span>.
              </p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
              Admin Tenant
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-sm text-text-primary mb-1.5">
                Identifier / Username Login <span class="text-error">*</span>
              </label>
              <input
                v-model="adminForm.identifier"
                type="text"
                minlength="3"
                maxlength="100"
                placeholder="tu_sma_testing"
                class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-primary mb-1.5">
                Nama Admin Sekolah <span class="text-error">*</span>
              </label>
              <input
                v-model="adminForm.name"
                type="text"
                maxlength="150"
                placeholder="Admin TU SMA Testing"
                class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-label text-label-sm text-text-primary mb-1.5">Email Login Admin (Opsional)</label>
              <input
                v-model="adminForm.email"
                type="email"
                maxlength="150"
                placeholder="tu@smatesting.sch.id"
                class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label class="font-label text-label-sm text-text-primary">
                  Password Awal (6 Digit Angka <span class="font-mono">ddmmyy</span>) <span class="text-error">*</span>
                </label>
                <button
                  @click="generatePassword"
                  type="button"
                  class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  <Sparkles class="w-3.5 h-3.5" />
                  Acak
                </button>
              </div>
              <div class="flex items-center gap-2">
                <input
                  v-model="adminForm.password"
                  type="text"
                  inputmode="numeric"
                  maxlength="6"
                  placeholder="150590"
                  class="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
                />
                <button
                  @click="copyPassword"
                  type="button"
                  :title="copied ? 'Tersalin' : 'Salin kata sandi'"
                  class="p-2.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle text-text-secondary cursor-pointer shrink-0"
                >
                  <Check v-if="copied" class="w-4 h-4 text-success" />
                  <Copy v-else class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input
                v-model="adminForm.mustSetPassword"
                type="checkbox"
                class="w-4 h-4 rounded border-border-strong text-primary focus:ring-primary/20"
              />
              <span class="font-body text-body-sm text-text-secondary">
                Wajib ganti password saat login pertama (<span class="font-mono">mustSetPassword</span>)
              </span>
            </label>

            <button
              @click="createAdminAccount"
              :disabled="adminLoading || !effectiveSlug"
              type="button"
              class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/90 text-on-secondary font-label text-label-sm cursor-pointer transition-colors disabled:opacity-60 shrink-0"
            >
              <UserPlus class="w-4 h-4" />
              {{ adminLoading ? 'Menyimpan...' : 'Buat Akun Admin TU' }}
            </button>
          </div>
        </section>
      </div>

      <!-- Right Live Preview Card -->
      <aside class="lg:col-span-4 lg:sticky lg:top-20 bg-surface rounded-xl border border-border p-5 shadow-sm space-y-5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <Eye class="w-4 h-4 text-primary" />
            <h2 class="font-display text-title-md text-text-primary">Pratinjau Profil Sekolah</h2>
          </div>
          <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-[11px]">
            Live API
          </span>
        </div>

        <!-- Paper Preview -->
        <div class="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-inner">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl border border-border bg-primary-soft/60 flex items-center justify-center shrink-0 overflow-hidden">
              <img v-if="form.logo_sekolah" :src="form.logo_sekolah" alt="Logo Sekolah" class="w-full h-full object-contain p-1" />
              <GraduationCap v-else class="w-5 h-5 text-primary" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-[13px] font-extrabold uppercase text-text-primary leading-tight truncate">
                {{ form.schoolName || selectedSchoolLabel }}
              </div>
              <div class="font-mono text-[11px] text-text-secondary mt-0.5 truncate">
                {{ effectiveSlug || '-' }}.sims.id
              </div>
            </div>
          </div>

          <div class="border-t border-border pt-2.5 space-y-1.5 text-[11px] text-text-secondary">
            <div>
              <strong class="text-text-primary">Visi:</strong>
              {{ form.visi || 'Belum diisi' }}
            </div>
            <div v-if="form.misiText.trim()">
              <strong class="text-text-primary">Misi:</strong>
              {{ form.misiText.split('\n').filter(Boolean).length }} poin misi
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between text-body-sm pt-1">
          <span class="text-text-secondary">Portal Sekolah:</span>
          <span class="font-mono text-mono-sm text-primary font-medium">{{ effectiveSlug || '-' }}.sims.id</span>
        </div>

        <button
          @click="saveTenantVisiMisi"
          :disabled="apiLoading || !effectiveSlug"
          type="button"
          class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer disabled:opacity-60"
        >
          <Save class="w-4 h-4" />
          {{ apiLoading ? 'Menyimpan...' : 'Simpan Profil Sekolah' }}
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useServisStore } from '../../stores/servis'
import {
  getSuperServiceSchools,
  getSchoolProfile,
  updateSchoolProfile,
  uploadSchoolFoto,
  uploadSchoolLogo,
  createSchoolAdminAccount,
} from '../../services/api/superService'
import {
  RefreshCw,
  GraduationCap,
  Image as ImageIcon,
  Upload,
  Eye,
  Save,
  X,
  Sparkles,
  Copy,
  Check,
  UserPlus,
} from 'lucide-vue-next'

const servisStore = useServisStore()

const dbSchools = ref([])
const schoolsLoading = ref(false)
const schoolOptions = computed(() => dbSchools.value)

const selectedPreset = ref('')
const customSlug = ref('')

const effectiveSlug = computed(() =>
  selectedPreset.value === '__custom__' ? customSlug.value.trim() : selectedPreset.value
)

const selectedSchoolLabel = computed(() => {
  const found = schoolOptions.value.find((o) => o.slug === effectiveSlug.value)
  return found?.label || effectiveSlug.value.toUpperCase() || 'NAMA SEKOLAH'
})

const loadedSchoolId = ref('')
const apiLoading = ref(false)
const uploadingTarget = ref('')
const successMessage = ref('')
const apiError = ref('')

const form = ref({
  schoolName: '',
  logo_sekolah: '',
  fotoProfile: '',
  visi: '',
  misiText: '',
})

const adminForm = ref({
  identifier: '',
  name: '',
  email: '',
  password: '150590',
  mustSetPassword: true,
})
const adminLoading = ref(false)
const copied = ref(false)

function generatePassword() {
  let digits = ''
  for (let i = 0; i < 6; i++) {
    digits += Math.floor(Math.random() * 10)
  }
  adminForm.value.password = digits
}

function copyPassword() {
  navigator.clipboard?.writeText(adminForm.value.password)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}

async function createAdminAccount() {
  apiError.value = ''
  successMessage.value = ''
  const slug = effectiveSlug.value
  if (!slug) {
    apiError.value = 'Pilih atau masukkan School Slug target terlebih dahulu.'
    return
  }

  const identifier = adminForm.value.identifier.trim()
  const name = adminForm.value.name.trim()
  const password = adminForm.value.password.trim()
  const email = adminForm.value.email.trim()

  if (identifier.length < 3) {
    apiError.value = 'Identifier / Username minimal 3 karakter.'
    return
  }
  if (!name) {
    apiError.value = 'Nama Admin Sekolah wajib diisi.'
    return
  }
  if (!/^\d{6}$/.test(password)) {
    apiError.value = 'Password awal wajib berupa 6 digit angka (format ddmmyy).'
    return
  }

  adminLoading.value = true
  try {
    const data = await createSchoolAdminAccount(slug, {
      identifier,
      name,
      email: email || undefined,
      password,
      mustSetPassword: adminForm.value.mustSetPassword,
    })

    servisStore.superadmins.unshift({
      id: data?.id || `sa-${Date.now()}`,
      name: data?.name || name,
      email: data?.email || identifier,
      school: form.value.schoolName || selectedSchoolLabel.value,
      status: data?.status === 'inactive' ? 'Terkunci' : 'Aktif',
      lastLogin: 'Belum login',
    })

    successMessage.value = `Akun Admin TU "${data?.identifier || identifier}" (${data?.role || 'admin'}) untuk ${slug} berhasil dibuat via API.`
    adminForm.value.identifier = ''
    adminForm.value.name = ''
    adminForm.value.email = ''
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    apiError.value = `${errCode}${err?.message || 'Gagal membuat akun Admin TU.'}`
  } finally {
    adminLoading.value = false
  }
}

function applyProfileResponse(data, slug) {
  if (!data) return
  loadedSchoolId.value = data.schoolId || data.id || ''
  form.value.schoolName = data.schoolName || selectedSchoolLabel.value
  form.value.logo_sekolah = data.logo_sekolah || ''
  form.value.fotoProfile = data.fotoProfile || ''
  form.value.visi = data.visi || ''
  if (Array.isArray(data.misi)) {
    form.value.misiText = data.misi.join('\n')
  } else if (typeof data.misi === 'string') {
    form.value.misiText = data.misi
  } else {
    form.value.misiText = ''
  }

  if (slug && data.schoolName) {
    const existing = dbSchools.value.find((s) => s.slug === slug)
    if (existing) {
      existing.label = data.schoolName
    } else {
      dbSchools.value.push({ slug, label: data.schoolName })
    }
    selectedPreset.value = slug
  }
}

async function fetchSchoolsList() {
  schoolsLoading.value = true
  try {
    const list = await getSuperServiceSchools({ page: 1, limit: 100, status: 'paid' })
    const items = Array.isArray(list) ? list : []
    dbSchools.value = items.map((s) => ({
      id: s.id,
      slug: s.schoolSlug,
      label: s.name || s.schoolSlug,
      status: s.status,
    }))
    if (!selectedPreset.value && dbSchools.value.length > 0) {
      selectedPreset.value = dbSchools.value[0].slug
    } else if (
      selectedPreset.value &&
      selectedPreset.value !== '__custom__' &&
      !dbSchools.value.some((s) => s.slug === selectedPreset.value) &&
      dbSchools.value.length > 0
    ) {
      selectedPreset.value = dbSchools.value[0].slug
    }
  } catch (err) {
    const errCode = err?.code ? `[${err.code}] ` : ''
    apiError.value = `${errCode}${err?.message || 'Gagal mengambil daftar sekolah dari API.'}`
  } finally {
    schoolsLoading.value = false
  }
}

async function loadSelectedSchoolProfile() {
  const slug = effectiveSlug.value
  if (!slug) return
  apiLoading.value = true
  apiError.value = ''
  successMessage.value = ''
  try {
    const data = await getSchoolProfile(slug)
    applyProfileResponse(data, slug)
  } catch (err) {
    loadedSchoolId.value = ''
    form.value = {
      schoolName: selectedSchoolLabel.value,
      logo_sekolah: '',
      fotoProfile: '',
      visi: '',
      misiText: '',
    }
    const errCode = err?.code ? `[${err.code}] ` : ''
    apiError.value = `${errCode}${err?.message || `Gagal memuat profil sekolah untuk "${slug}".`}`
  } finally {
    apiLoading.value = false
  }
}

async function saveTenantVisiMisi() {
  const slug = effectiveSlug.value
  if (!slug) return
  const misiList = form.value.misiText
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  if (!form.value.visi.trim() && misiList.length === 0) {
    apiError.value = 'Minimal isi Visi atau Misi sekolah sebelum menyimpan.'
    return
  }

  apiLoading.value = true
  apiError.value = ''
  successMessage.value = ''
  try {
    const data = await updateSchoolProfile(slug, {
      visi: form.value.visi.trim() || undefined,
      misi: misiList.length > 0 ? misiList : undefined,
    })
    applyProfileResponse(data, slug)
    successMessage.value = `Profil sekolah "${form.value.schoolName || slug}" berhasil disimpan ke API.`
  } catch (err) {
    apiError.value = err?.message || 'Gagal menyimpan Visi & Misi sekolah.'
  } finally {
    apiLoading.value = false
  }
}

async function handleApiFileUpload(event, type) {
  const file = event.target.files?.[0]
  const slug = effectiveSlug.value
  if (!file || !slug) return

  if (file.size > 2 * 1024 * 1024) {
    apiError.value = 'Ukuran file melebihi batas maksimal 2 MB.'
    event.target.value = ''
    return
  }

  apiLoading.value = true
  uploadingTarget.value = type
  apiError.value = ''
  successMessage.value = ''
  try {
    const data =
      type === 'logo'
        ? await uploadSchoolLogo(slug, file)
        : await uploadSchoolFoto(slug, file)
    applyProfileResponse(data, slug)
    successMessage.value = `${type === 'logo' ? 'Logo sekolah' : 'Foto profil sekolah'} berhasil diunggah ke API.`
  } catch (err) {
    apiError.value = err?.message || `Gagal mengunggah ${type === 'logo' ? 'logo sekolah' : 'foto profil'}.`
  } finally {
    apiLoading.value = false
    uploadingTarget.value = ''
    event.target.value = ''
  }
}

watch(selectedPreset, (val) => {
  if (val && val !== '__custom__') {
    loadSelectedSchoolProfile()
  }
})

onMounted(async () => {
  await fetchSchoolsList()
  if (effectiveSlug.value) {
    loadSelectedSchoolProfile()
  }
})
</script>
