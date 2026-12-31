<template>
  <div class="flex flex-col gap-5">
    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-2xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat profil siswa...
    </div>

    <!-- Screen View (hidden saat print) -->
    <template v-else>
      <div class="flex flex-col gap-5 print:hidden">
      <!-- Header Profil Singkat (matching Stitch card) -->
      <section class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-4 min-w-0">
            <div class="relative w-16 h-16 rounded-full overflow-hidden bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0 shadow-sm border border-border">
              <img
                v-if="studentPhoto"
                :src="studentPhoto"
                :alt="`Foto profil ${studentName}`"
                class="w-full h-full object-cover"
              />
              <span v-else>{{ initials }}</span>
            </div>
            <div class="flex flex-col min-w-0">
              <h2 class="font-headline text-title-lg text-text-primary leading-tight truncate">{{ studentName }}</h2>
              <p class="font-body text-body-sm text-text-secondary mt-0.5 truncate">
                Kelas {{ className }} • NISN {{ studentNisn }}
              </p>
              <div class="flex flex-wrap items-center gap-2 mt-1.5">
                <span
                  class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
                  :class="status === 'active' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle'"
                >
                  {{ status === 'active' ? 'Aktif' : status }}
                </span>
                <span class="font-label text-label-sm text-primary">{{ schoolName }}</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0 print:hidden">
            <input
              ref="photoInputRef"
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              class="hidden"
              @change="handlePhotoSelected"
            />
            <button
              type="button"
              :disabled="uploadingPhoto"
              @click="triggerPhotoPicker"
              class="px-4 py-2 rounded-full border border-primary/30 bg-primary-soft/60 hover:bg-primary-soft text-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Upload class="w-4 h-4" />
              <span>{{ uploadingPhoto ? 'Mengunggah...' : studentPhoto ? 'Ganti Foto' : 'Upload Foto' }}</span>
            </button>
            <button
              type="button"
              @click="printCard"
              class="px-4 py-2 rounded-full border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-2 transition-colors"
            >
              <Printer class="w-4 h-4 text-primary" />
              <span>Cetak Kartu Pelajar</span>
            </button>
          </div>
        </div>

        <div v-if="uploadError" class="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-error font-body text-body-sm">
          {{ uploadError }}
        </div>
        <div v-if="uploadSuccess" class="px-3.5 py-2.5 rounded-xl bg-success-soft text-on-success-soft font-body text-body-sm">
          {{ uploadSuccess }}
        </div>
      </section>

      <!-- Grid Kartu Pelajar & Biodata -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <!-- Kartu Pelajar Digital -->
        <div class="flex flex-col gap-5">
          <article class="p-6 rounded-2xl bg-gradient-to-br from-primary to-blue-800 text-on-primary shadow-md flex flex-col justify-between min-h-[210px]">
            <div class="flex justify-between items-center gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-blue-100">Kartu Pelajar Digital</span>
              <span class="px-2.5 py-0.5 rounded-full bg-white/20 font-label text-label-sm truncate">{{ schoolName }}</span>
            </div>
            <div class="space-y-1 my-5">
              <h4 class="font-headline text-title-lg">{{ studentName }}</h4>
              <p class="font-mono text-body-sm text-blue-100">NISN: {{ studentNisn }}</p>
            </div>
            <div class="flex justify-between items-end pt-4 border-t border-white/20 font-label text-label-sm text-blue-100">
              <span>Kelas {{ className }}</span>
              <span class="font-mono">{{ academicYearLabel || 'AKTIF' }}</span>
            </div>
          </article>

          <!-- Ganti Password Pertama Kali (hanya aktif jika mustSetPassword === true) -->
          <form
            v-if="auth.mustSetPassword"
            @submit.prevent="submitFirstLoginPassword"
            class="bg-surface border border-warning/40 rounded-2xl p-5 shadow-sm flex flex-col gap-4 print:hidden"
          >
            <div class="border-b border-border pb-3">
              <h3 class="font-headline text-title-md text-text-primary">Wajib Ganti Kata Sandi Awal</h3>
              <p class="font-body text-body-sm text-text-secondary">
                Akun Anda masih menggunakan kata sandi sementara. Silakan buat kata sandi baru 6 digit.
              </p>
            </div>
            <div v-if="pwError" class="p-3 rounded-xl bg-red-50 text-error font-body text-body-sm">{{ pwError }}</div>
            <div v-if="pwSuccess" class="p-3 rounded-xl bg-success-soft text-on-success-soft font-body text-body-sm">{{ pwSuccess }}</div>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Kata Sandi Sementara / Saat Ini (6 digit angka)</span>
              <input
                v-model="pwForm.currentPassword"
                type="password"
                required
                pattern="\d{6}"
                minlength="6"
                maxlength="6"
                inputmode="numeric"
                placeholder="Contoh: 150590"
                class="rounded-xl border border-border bg-background px-3 py-2 font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary"
              />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Kata Sandi Baru (6 digit angka)</span>
              <input
                v-model="pwForm.newPassword"
                type="password"
                required
                pattern="\d{6}"
                minlength="6"
                maxlength="6"
                inputmode="numeric"
                placeholder="6 digit angka"
                class="rounded-xl border border-border bg-background px-3 py-2 font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary"
              />
            </label>
            <div class="flex justify-end">
              <button
                type="submit"
                :disabled="pwSaving"
                class="px-5 py-2 rounded-full bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
              >
                {{ pwSaving ? 'Menyimpan...' : 'Simpan Kata Sandi Baru' }}
              </button>
            </div>
          </form>

          <!-- Keamanan Akun (PIN 6 Digit) -->
          <article v-else class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-4 print:hidden">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <ShieldCheck class="w-5 h-5 text-primary shrink-0" />
                <h3 class="font-headline text-title-md text-text-primary truncate">Keamanan Akun</h3>
              </div>
              <span
                class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0"
                :class="pinConfigured ? 'bg-success-soft text-on-success-soft' : 'bg-amber-50 text-amber-700 border border-amber-200/80'"
              >
                {{ pinConfigured ? 'PIN Aktif' : 'PIN Belum Diatur' }}
              </span>
            </div>

            <p class="font-body text-body-sm text-text-secondary leading-relaxed">
              Masukkan PIN keamanan 6 digit untuk melindungi akses akun siswa dan pemulihan kata sandi.
            </p>

            <div v-if="pinError" class="p-3 rounded-xl bg-red-50 border border-red-200 text-error font-body text-body-sm">
              {{ pinError }}
            </div>
            <div v-if="pinSuccess" class="p-3 rounded-xl bg-success-soft text-on-success-soft font-body text-body-sm">
              {{ pinSuccess }}
            </div>

            <form @submit.prevent="submitSecurityPin" class="flex flex-col gap-3.5">
              <div class="flex items-center justify-between gap-2">
                <label class="font-label text-label-sm text-text-primary">
                  PIN Keamanan (6 Digit)
                </label>
                <button
                  type="button"
                  @click="showPin = !showPin"
                  class="inline-flex items-center gap-1 text-text-secondary hover:text-primary font-label text-label-sm cursor-pointer transition-colors"
                >
                  <EyeOff v-if="showPin" class="w-3.5 h-3.5" />
                  <Eye v-else class="w-3.5 h-3.5" />
                  <span>{{ showPin ? 'Sembunyikan' : 'Tampilkan' }}</span>
                </button>
              </div>

              <div class="grid grid-cols-6 gap-2 sm:gap-2.5" @paste="handlePinPaste">
                <input
                  v-for="(_, index) in 6"
                  :key="index"
                  :ref="(el) => (pinInputRefs[index] = el)"
                  :value="pinDigits[index]"
                  :type="showPin ? 'text' : 'password'"
                  inputmode="numeric"
                  maxlength="1"
                  autocomplete="one-time-code"
                  :aria-label="`Digit PIN ${index + 1}`"
                  @input="handlePinInput(index, $event)"
                  @keydown="handlePinKeydown(index, $event)"
                  class="w-full h-11 sm:h-12 text-center font-mono text-title-md text-text-primary bg-surface-subtle/60 border border-border rounded-xl focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              <label v-if="needCurrentPassword" class="flex flex-col gap-1">
                <span class="font-label text-label-sm text-text-secondary">
                  Konfirmasi Kata Sandi Saat Ini (6 digit)
                </span>
                <input
                  v-model="pinCurrentPassword"
                  :type="showPin ? 'text' : 'password'"
                  inputmode="numeric"
                  pattern="\d{6}"
                  minlength="6"
                  maxlength="6"
                  required
                  placeholder="Masukkan kata sandi saat ini"
                  class="rounded-xl border border-border bg-background px-3 py-2 font-mono text-body-sm text-text-primary focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                />
              </label>

              <button
                type="submit"
                :disabled="pinSaving || !isPinComplete"
                class="w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-blue-700 text-on-primary font-label text-label-md shadow-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {{ pinSaving ? 'Menyimpan...' : pinConfigured ? 'Perbarui PIN 6 Digit' : 'Simpan PIN 6 Digit' }}
              </button>
            </form>
          </article>
        </div>

        <!-- Biodata Resmi (Clean row-by-row list matching Stitch) -->
        <article class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2 pb-1">
            <h3 class="font-headline text-title-lg text-text-primary">Biodata Resmi</h3>
            <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
              Data Server
            </span>
          </div>

          <dl class="divide-y divide-border font-body text-body-sm">
            <div class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">NISN</dt>
              <dd class="font-mono text-mono-sm text-text-primary text-right">{{ studentNisn }}</dd>
            </div>
            <div class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">Jenis Kelamin</dt>
              <dd class="font-label text-label-md text-text-primary text-right">{{ genderLabel }}</dd>
            </div>
            <div class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">Email</dt>
              <dd class="font-label text-label-md text-text-primary text-right break-all">{{ auth.user?.email || '-' }}</dd>
            </div>
            <div class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">Identifier Login</dt>
              <dd class="font-mono text-mono-sm text-text-primary text-right">{{ auth.user?.identifier || '-' }}</dd>
            </div>
            <div v-if="extendedStudent?.birthPlace || extendedStudent?.tanggal_lahir" class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">Tempat / Tgl Lahir</dt>
              <dd class="font-label text-label-md text-text-primary text-right">
                {{ [extendedStudent.birthPlace, extendedStudent.tanggal_lahir].filter(Boolean).join(', ') }}
              </dd>
            </div>
            <div v-if="extendedStudent?.religion" class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">Agama</dt>
              <dd class="font-label text-label-md text-text-primary text-right">{{ extendedStudent.religion }}</dd>
            </div>
            <div v-if="extendedStudent?.phone" class="py-3 flex items-center justify-between gap-4">
              <dt class="text-text-secondary shrink-0">No. Telepon</dt>
              <dd class="font-mono text-mono-sm text-text-primary text-right">{{ extendedStudent.phone }}</dd>
            </div>
            <div v-if="extendedStudent?.address" class="py-3 flex flex-col gap-1">
              <dt class="text-text-secondary">Alamat</dt>
              <dd class="font-label text-label-md text-text-primary">{{ extendedStudent.address }}</dd>
            </div>
          </dl>

          <p class="font-body text-label-sm text-on-surface-subtle bg-surface-subtle p-3 rounded-xl">
            Perubahan biodata dikelola oleh Admin Sekolah / TU.
          </p>
        </article>
      </section>
      </div>

      <!-- Format Cetak Kartu Pelajar (Hanya tampil saat print) -->
      <div class="hidden print:flex print-kartu-wrapper items-center justify-center">
        <div class="kartu-pelajar-sheet">
          <!-- Header Banner Biru -->
          <div class="kartu-header">
            <div class="kartu-logo-wrap">
              <img v-if="schoolLogo" :src="schoolLogo" alt="Logo Sekolah" class="w-full h-full object-contain" />
              <svg v-else viewBox="0 0 64 64" class="w-full h-full" aria-hidden="true">
                <circle cx="32" cy="32" r="30" fill="#ffffff" stroke="#0b4f82" stroke-width="2" />
                <path d="M32 14 L46 21 V35 C46 43.5 39.8 49.6 32 52 C24.2 49.6 18 43.5 18 35 V21 Z" fill="#0d6eb3" />
                <path d="M32 22 L38 25.5 V33.5 C38 38.2 35.4 41.5 32 43 C28.6 41.5 26 38.2 26 33.5 V25.5 Z" fill="#ffffff" />
                <circle cx="32" cy="32" r="3.5" fill="#0d6eb3" />
              </svg>
            </div>
            <div class="kartu-header-text">
              <p class="kartu-header-sub">PEMERINTAH KABUPATEN / KOTA {{ schoolCity.toUpperCase() }}</p>
              <h1 class="kartu-header-school">{{ schoolName.toUpperCase() }}</h1>
              <p v-if="schoolAddress" class="kartu-header-meta">{{ schoolAddress }}</p>
              <p v-if="schoolPhone" class="kartu-header-meta">Telp. {{ schoolPhone }}</p>
            </div>
          </div>

          <!-- Garis Aksen Biru Muda -->
          <div class="kartu-accent-bar"></div>

          <!-- Body Kartu -->
          <div class="kartu-body">
            <!-- Watermark Halus di Kanan Bawah -->
            <svg class="kartu-watermark" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <path d="M120 190 C120 130 155 85 185 45 C140 70 108 110 98 165" stroke="#9aa5b1" stroke-width="3" stroke-linecap="round" />
              <path d="M128 145 C150 138 170 120 182 95 C155 102 136 118 128 145 Z" fill="#cbd2d9" />
              <path d="M115 112 C110 85 122 58 146 42 C142 70 132 95 115 112 Z" fill="#cbd2d9" />
              <path d="M98 160 C72 155 52 136 44 112 C70 116 90 132 98 160 Z" fill="#cbd2d9" />
              <circle cx="152" cy="70" r="10" stroke="#cbd2d9" stroke-width="2" />
              <circle cx="80" cy="140" r="8" stroke="#cbd2d9" stroke-width="1.5" />
            </svg>

            <div class="kartu-content">
              <!-- Pas Foto 3x4 -->
              <div class="kartu-photo-box">
                <img v-if="studentPhoto" :src="studentPhoto" :alt="studentName" class="w-full h-full object-cover" />
                <div v-else class="w-full h-full flex flex-col items-center justify-center text-white/95">
                  <span class="kartu-photo-initials">{{ initials }}</span>
                  <span class="kartu-photo-label">Foto 3 × 4</span>
                </div>
              </div>

              <!-- Identitas Siswa -->
              <div class="kartu-info">
                <h2 class="kartu-title">KARTU PELAJAR</h2>
                <table class="kartu-table">
                  <tbody>
                    <tr>
                      <td class="label">NISN</td>
                      <td class="colon">:</td>
                      <td class="value">{{ studentNisn }}</td>
                    </tr>
                    <tr>
                      <td class="label">Nama</td>
                      <td class="colon">:</td>
                      <td class="value font-semibold">{{ studentName.toUpperCase() }}</td>
                    </tr>
                    <tr>
                      <td class="label">Tempat/Tgl/Lahir</td>
                      <td class="colon">:</td>
                      <td class="value">{{ birthInfoLabel }}</td>
                    </tr>
                    <tr>
                      <td class="label">Jenis Kelamin</td>
                      <td class="colon">:</td>
                      <td class="value">{{ genderLabel }}</td>
                    </tr>
                    <tr>
                      <td class="label">Alamat</td>
                      <td class="colon">:</td>
                      <td class="value">{{ studentAddress }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Footer Kartu: Catatan + TTD Kepsek -->
            <div class="kartu-footer">
              <div class="kartu-note-box">
                <p>Kartu ini berlaku selama menjadi siswa</p>
                <p class="kartu-note-school">{{ schoolName.toUpperCase() }}</p>
              </div>
              <div class="kartu-signature-box">
                <p class="kartu-sig-role">Kepala Sekolah</p>
                <div class="kartu-sig-space">
                  <img
                    v-if="principalSignature"
                    :src="principalSignature"
                    alt="Tanda tangan Kepala Sekolah"
                    class="max-h-9 object-contain mx-auto"
                  />
                </div>
                <p class="kartu-sig-name">{{ principalName }}</p>
                <p class="kartu-sig-nip">NIP. {{ principalNip }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { Printer, Upload, ShieldCheck, Eye, EyeOff } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { firstLoginChange, setSecurityPin } from '../../services/api/auth'
import { getStudentReportCards } from '../../services/api/siswaPortal'
import { uploadStudentPhoto } from '../../services/api/siswa'

const auth = useAuthStore()
const ctx = inject('siswaContext')

const loading = ref(true)
const extendedStudent = ref(null)
const reportData = ref(null)

// Upload pas foto siswa state
const photoInputRef = ref(null)
const uploadedPhoto = ref('')
const uploadingPhoto = ref(false)
const uploadError = ref('')
const uploadSuccess = ref('')

const pwForm = reactive({ currentPassword: '', newPassword: '' })
const pwSaving = ref(false)
const pwError = ref('')
const pwSuccess = ref('')

// Security PIN 6-digit state
const pinDigits = ref(['', '', '', '', '', ''])
const pinInputRefs = ref([])
const showPin = ref(false)
const pinCurrentPassword = ref('')
const needCurrentPassword = ref(false)
const pinSaving = ref(false)
const pinError = ref('')
const pinSuccess = ref('')
const localPinSaved = ref(false)
const pinConfigured = computed(() => Boolean(auth.user?.securityPinConfigured || auth.user?.hasSecurityPin || localPinSaved.value))
const pinValue = computed(() => pinDigits.value.join(''))
const isPinComplete = computed(() => /^\d{6}$/.test(pinValue.value))

const profile = computed(() => ctx.portalData.value?.profile || null)
const schoolName = computed(() => auth.schoolName || 'SIMS Sekolah')
const studentName = computed(() => profile.value?.name || auth.displayName || 'Siswa')
const studentNisn = computed(() => profile.value?.nisn || auth.user?.identifier || '-')
const className = computed(() => ctx.portalData.value?.class?.name || 'Belum ada kelas')
const status = computed(() => profile.value?.status || auth.user?.status || 'active')

const genderLabel = computed(() => {
  const g = profile.value?.gender || extendedStudent.value?.gender
  if (g === 'L') return 'Laki-laki'
  if (g === 'P') return 'Perempuan'
  return '-'
})

const birthInfoLabel = computed(() => {
  const place = extendedStudent.value?.birthPlace || profile.value?.birthPlace || ''
  const date = extendedStudent.value?.tanggal_lahir || extendedStudent.value?.birthDate || profile.value?.birthDate || ''
  const parts = [place, date].filter(Boolean)
  return parts.length > 0 ? parts.join(', ') : '-'
})

const studentId = computed(() =>
  profile.value?.id ||
  profile.value?._id ||
  extendedStudent.value?.id ||
  extendedStudent.value?._id ||
  auth.user?.studentId ||
  auth.user?.profile?.id ||
  auth.user?.profile?._id ||
  ''
)
const studentAddress = computed(() => extendedStudent.value?.address || profile.value?.address || '-')
const studentPhoto = computed(() =>
  uploadedPhoto.value ||
  profile.value?.pasFoto ||
  extendedStudent.value?.pasFoto ||
  extendedStudent.value?.photo ||
  profile.value?.photo ||
  ctx.studentPhoto?.value ||
  ''
)

const schoolLogo = computed(() => reportData.value?.school?.logo || auth.user?.school?.logo || '')
const schoolAddress = computed(() => reportData.value?.school?.address || auth.user?.school?.address || '')
const schoolPhone = computed(() => reportData.value?.school?.phone || auth.user?.school?.phone || '')
const schoolCity = computed(() => {
  const city = reportData.value?.administration?.city || reportData.value?.school?.city || ''
  return city || ''
})

const principalName = computed(() => reportData.value?.administration?.principalName || '.........................')
const principalNip = computed(() => reportData.value?.administration?.principalNip || '-')
const principalSignature = computed(() => reportData.value?.administration?.principalSignature || '')

const academicYearLabel = computed(() => {
  const ay = ctx.portalData.value?.academicYear
  return ay?.year ? `TA ${ay.year}` : ''
})

const initials = computed(() => {
  const name = studentName.value
  if (!name || name === '-') return 'SW'
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
})

async function submitFirstLoginPassword() {
  pwSaving.value = true
  pwError.value = ''
  pwSuccess.value = ''
  try {
    await firstLoginChange({
      currentPassword: pwForm.currentPassword,
      newPassword: pwForm.newPassword,
    })
    pwSuccess.value = 'Kata sandi baru berhasil disimpan.'
    pwForm.currentPassword = ''
    pwForm.newPassword = ''
    await auth.fetchMe()
  } catch (err) {
    pwError.value = err.message || 'Gagal memperbarui kata sandi.'
  } finally {
    pwSaving.value = false
  }
}

function handlePinInput(index, event) {
  const raw = String(event.target.value || '').replace(/\D/g, '')
  pinError.value = ''
  pinSuccess.value = ''
  if (!raw) {
    pinDigits.value[index] = ''
    return
  }
  pinDigits.value[index] = raw.slice(-1)
  if (index < 5) {
    pinInputRefs.value[index + 1]?.focus()
  }
}

function handlePinKeydown(index, event) {
  if (event.key === 'Backspace' && !pinDigits.value[index] && index > 0) {
    pinInputRefs.value[index - 1]?.focus()
  } else if (event.key === 'ArrowLeft' && index > 0) {
    pinInputRefs.value[index - 1]?.focus()
  } else if (event.key === 'ArrowRight' && index < 5) {
    pinInputRefs.value[index + 1]?.focus()
  }
}

function handlePinPaste(event) {
  const pasted = (event.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6)
  if (!pasted) return
  event.preventDefault()
  const next = ['', '', '', '', '', '']
  for (let i = 0; i < pasted.length; i += 1) {
    next[i] = pasted[i]
  }
  pinDigits.value = next
  const focusIdx = Math.min(pasted.length, 5)
  pinInputRefs.value[focusIdx]?.focus()
}

async function submitSecurityPin() {
  pinError.value = ''
  pinSuccess.value = ''
  if (!isPinComplete.value) {
    pinError.value = 'Mohon lengkapi 6 digit angka PIN keamanan.'
    return
  }
  if (!needCurrentPassword.value) {
    needCurrentPassword.value = true
    return
  }
  if (!/^\d{6}$/.test(pinCurrentPassword.value)) {
    pinError.value = 'Kata sandi saat ini harus 6 digit angka.'
    return
  }

  pinSaving.value = true
  try {
    const res = await setSecurityPin({
      currentPassword: pinCurrentPassword.value,
      securityPin: pinValue.value,
    })
    const configured = res?.data?.configured ?? res?.configured ?? true
    localPinSaved.value = Boolean(configured)
    pinSuccess.value = configured
      ? 'PIN keamanan 6 digit berhasil disimpan.'
      : 'Permintaan diproses, namun status PIN belum aktif.'
    pinDigits.value = ['', '', '', '', '', '']
    pinCurrentPassword.value = ''
    needCurrentPassword.value = false
    await auth.fetchMe()
  } catch (err) {
    const status = err?.status || err?.response?.status
    if (status === 403) {
      pinError.value = err?.message || 'Role tidak diizinkan atau tenant mismatch. Saat ini endpoint Security PIN di server khusus admin.'
    } else if (status === 401) {
      pinError.value = err?.message || 'Sesi tidak valid atau kadaluarsa. Silakan login ulang.'
    } else if (status === 404) {
      pinError.value = err?.message || 'Sekolah atau resource tidak ditemukan.'
    } else if (status === 400) {
      pinError.value = err?.message || 'Validasi input gagal. Pastikan password saat ini dan PIN masing-masing 6 digit angka.'
    } else {
      pinError.value = err?.message || 'Gagal menyimpan PIN keamanan.'
    }
  } finally {
    pinSaving.value = false
  }
}

function triggerPhotoPicker() {
  uploadError.value = ''
  uploadSuccess.value = ''
  photoInputRef.value?.click()
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

async function handlePhotoSelected(event) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return

  uploadError.value = ''
  uploadSuccess.value = ''

  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    uploadError.value = 'Format foto harus JPG, JPEG, PNG, atau WEBP.'
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    uploadError.value = 'Ukuran foto maksimal 2 MB.'
    return
  }
  if (!studentId.value) {
    uploadError.value = 'ID siswa tidak ditemukan. Silakan muat ulang halaman.'
    return
  }

  uploadingPhoto.value = true
  try {
    const method = studentPhoto.value ? 'PATCH' : 'POST'
    const res = await uploadStudentPhoto(studentId.value, file, method)
    const serverPhoto =
      res?.data?.pasFoto ||
      res?.pasFoto ||
      res?.data?.photo ||
      res?.photo ||
      ''
    uploadedPhoto.value = serverPhoto || (await readFileAsDataUrl(file))
    ctx.updateStudentPhoto?.(uploadedPhoto.value)
    uploadSuccess.value = 'Foto profil & pas foto kartu pelajar berhasil diperbarui.'
    await Promise.allSettled([
      auth.fetchMe(),
      ctx.refreshPortal?.(),
    ])
  } catch (err) {
    const status = err?.status || err?.response?.status
    if (status === 403) {
      uploadError.value = err?.message || 'Unggah foto siswa saat ini dibatasi untuk Admin Sekolah / Tata Usaha di server.'
    } else if (status === 400) {
      uploadError.value = err?.message || 'File foto tidak valid. Gunakan JPG/PNG/WEBP maksimal 2 MB.'
    } else if (status === 404) {
      uploadError.value = err?.message || 'Data siswa tidak ditemukan di server.'
    } else {
      uploadError.value = err?.message || 'Gagal mengunggah foto siswa.'
    }
  } finally {
    uploadingPhoto.value = false
  }
}

function printCard() {
  window.print()
}

onMounted(async () => {
  try {
    await Promise.allSettled([
      auth.fetchMe(),
      getStudentReportCards().then((res) => {
        const list = Array.isArray(res) ? res : res?.data || []
        if (list[0]) {
          reportData.value = list[0]
          if (list[0].student) extendedStudent.value = list[0].student
        }
      }),
    ])
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.kartu-pelajar-sheet {
  width: 148mm;
  height: 94mm;
  border: 1px solid #cbd5e1;
  border-radius: 3mm;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #f1f5f9;
  font-family: Georgia, 'Times New Roman', serif;
  color: #111827;
  box-shadow: none;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.kartu-header {
  background: linear-gradient(180deg, #0b5d9a 0%, #1176be 100%);
  color: #ffffff;
  padding: 3.5mm 5mm;
  display: flex;
  align-items: center;
  gap: 3.5mm;
}

.kartu-logo-wrap {
  width: 15mm;
  height: 15mm;
  flex-shrink: 0;
  border-radius: 9999px;
  overflow: hidden;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kartu-header-text {
  flex: 1;
  text-align: center;
  line-height: 1.2;
}

.kartu-header-sub {
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.4px;
  margin: 0;
}

.kartu-header-school {
  font-size: 13.5pt;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0.5mm 0 1mm;
}

.kartu-header-meta {
  font-size: 7.5pt;
  margin: 0;
  opacity: 0.96;
}

.kartu-accent-bar {
  height: 1.6mm;
  background: #38bdf8;
  flex-shrink: 0;
}

.kartu-body {
  position: relative;
  flex: 1;
  background: linear-gradient(180deg, #f8fafc 0%, #e5e9f0 100%);
  padding: 4.5mm 5.5mm 4mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.kartu-watermark {
  position: absolute;
  right: -2mm;
  bottom: -2mm;
  width: 52mm;
  height: 52mm;
  opacity: 0.35;
  pointer-events: none;
  z-index: 0;
}

.kartu-content {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 5mm;
  align-items: flex-start;
}

.kartu-photo-box {
  width: 28mm;
  height: 36mm;
  background: #c8102e;
  border: 2px solid #ffffff;
  border-radius: 1.5mm;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
}

.kartu-photo-initials {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 18pt;
  font-weight: 700;
  letter-spacing: 1px;
}

.kartu-photo-label {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 7pt;
  margin-top: 1.5mm;
  opacity: 0.9;
}

.kartu-info {
  flex: 1;
  min-width: 0;
}

.kartu-title {
  text-align: center;
  font-size: 12.5pt;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 2px;
  letter-spacing: 0.8px;
  margin: 0 0 3.5mm;
  color: #111827;
}

.kartu-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 9pt;
  line-height: 1.42;
}

.kartu-table td {
  vertical-align: top;
  padding: 0.45mm 0;
}

.kartu-table td.label {
  width: 32mm;
  white-space: nowrap;
  color: #1f2937;
}

.kartu-table td.colon {
  width: 3.5mm;
  text-align: center;
}

.kartu-table td.value {
  color: #111827;
  word-break: break-word;
}

.kartu-footer {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6mm;
  margin-top: 2mm;
}

.kartu-note-box {
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.4);
  padding: 2mm 4.5mm;
  font-size: 7.3pt;
  font-style: italic;
  text-align: center;
  line-height: 1.35;
  color: #1f2937;
  min-width: 60mm;
}

.kartu-note-box p {
  margin: 0;
}

.kartu-note-school {
  font-weight: 600;
}

.kartu-signature-box {
  text-align: center;
  font-size: 8.5pt;
  line-height: 1.3;
  min-width: 48mm;
}

.kartu-sig-role {
  margin: 0;
  color: #1f2937;
}

.kartu-sig-space {
  height: 11mm;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kartu-sig-name {
  margin: 0;
  font-weight: 700;
  text-decoration: underline;
  color: #111827;
}

.kartu-sig-nip {
  margin: 0.4mm 0 0;
  font-size: 8pt;
  color: #111827;
}

@media print {
  @page {
    size: A4 landscape;
    margin: 10mm;
  }

  .print-kartu-wrapper {
    width: 100%;
    min-height: calc(100vh - 20mm);
    display: flex !important;
    align-items: center;
    justify-content: center;
  }

  .kartu-pelajar-sheet {
    page-break-inside: avoid;
    break-inside: avoid;
  }
}
</style>
