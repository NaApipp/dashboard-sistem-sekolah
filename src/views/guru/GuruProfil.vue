<template>
  <div class="flex flex-col gap-5">
    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-2xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat profil guru...
    </div>

    <template v-else>
      <!-- Header Profil Singkat -->
      <section class="bg-surface border border-border rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4 min-w-0">
          <div class="relative shrink-0">
            <span class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shadow-sm">
              {{ initials }}
            </span>
          </div>
          <div class="flex flex-col min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="font-headline text-title-lg text-text-primary truncate">{{ teacherName }}</h2>
              <span
                class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0"
                :class="status === 'active' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle'"
              >
                {{ status === 'active' ? 'Status: Aktif' : `Status: ${status}` }}
              </span>
            </div>
            <p class="font-body text-body-sm text-text-secondary mt-0.5 truncate">
              <template v-if="teacherNip !== '-'">NIP {{ teacherNip }} • </template>{{ roleSummary }}
            </p>
            <p class="font-label text-label-sm text-primary mt-0.5 truncate">{{ schoolName }}</p>
          </div>
        </div>
        <button
          type="button"
          @click="printCard"
          class="px-4 py-2 rounded-full border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-2 self-start sm:self-center shrink-0 print:hidden transition-colors"
        >
          <Printer class="w-4 h-4 text-primary" />
          <span>Cetak Kartu Pendidik</span>
        </button>
      </section>

      <!-- Main Grid: Profil & Kontak (Left) + Kartu Pendidik & Keamanan (Right) -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Profil & Kontak Guru -->
        <article class="lg:col-span-7 bg-surface border border-border rounded-2xl p-5 md:p-6 shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-border">
            <h3 class="font-headline text-title-lg text-text-primary">Profil &amp; Kontak Guru</h3>
            <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
              Data Server
            </span>
          </div>

          <!-- Desktop 2-column grid / Mobile stacked clean rows -->
          <dl class="divide-y divide-border sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5 font-body text-body-sm">
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Nama Lengkap</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 text-right sm:text-left">{{ teacherName }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">NIP</dt>
              <dd class="font-mono text-mono-sm text-text-primary sm:mt-0.5 text-right sm:text-left">{{ teacherNip }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Email Resmi Guru</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 break-all text-right sm:text-left">{{ teacherEmail }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Identifier Login</dt>
              <dd class="font-mono text-mono-sm text-text-primary sm:mt-0.5 text-right sm:text-left">{{ teacherIdentifier }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Mata Pelajaran Diampu</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 text-right sm:text-left">{{ subjectsText }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Tugas Tambahan</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 text-right sm:text-left">{{ additionalDutyText }}</dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Jumlah Kelas Diajar</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 text-right sm:text-left tabular-nums">
                {{ classesCount }} Kelas
              </dd>
            </div>
            <div class="py-3 sm:py-0 flex items-center justify-between sm:block gap-4">
              <dt class="text-label-sm text-text-secondary shrink-0">Total Jadwal</dt>
              <dd class="font-label text-label-md text-text-primary sm:mt-0.5 text-right sm:text-left tabular-nums">
                {{ schedulesCount }} Sesi / Minggu
              </dd>
            </div>
          </dl>

          <p class="font-body text-label-sm text-on-surface-subtle bg-surface-subtle p-3.5 rounded-xl leading-relaxed mt-1">
            Perubahan data kepegawaian, email resmi, mata pelajaran yang diampu, maupun reset kata sandi guru dikelola oleh Admin Sekolah / Tata Usaha.
          </p>
        </article>

        <!-- Right Column: Kartu Pendidik Digital + Keamanan Akun -->
        <div class="lg:col-span-5 flex flex-col gap-5">
          <!-- Kartu Pendidik Digital -->
          <article class="p-6 rounded-2xl bg-gradient-to-br from-primary to-blue-800 text-on-primary shadow-md flex flex-col justify-between min-h-[210px]">
            <div class="flex justify-between items-center gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-blue-100">Kartu Pendidik Digital</span>
              <span class="px-2.5 py-0.5 rounded-full bg-white/20 font-label text-label-sm truncate">{{ schoolName }}</span>
            </div>
            <div class="space-y-1 my-5">
              <h4 class="font-headline text-title-lg">{{ teacherName }}</h4>
              <p class="font-mono text-body-sm text-blue-100">NIP: {{ teacherNip }}</p>
            </div>
            <div class="flex justify-between items-end pt-4 border-t border-white/20 font-label text-label-sm text-blue-100 gap-2">
              <span class="truncate">{{ cardFooterRole }}</span>
              <span class="font-mono shrink-0">{{ academicYearShort || 'AKTIF' }}</span>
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
              Masukkan PIN keamanan 6 digit untuk melindungi akses akun guru, pengisian nilai, dan validasi rapor.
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
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { Printer, ShieldCheck, Eye, EyeOff } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { firstLoginChange, setSecurityPin } from '../../services/api/auth'

const auth = useAuthStore()
const ctx = inject('guruContext')

const loading = ref(true)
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
const pinConfigured = computed(() => Boolean(auth.user?.securityPinConfigured || auth.user?.hasSecurityPin || localPinSaved.value))
const localPinSaved = ref(false)
const pinValue = computed(() => pinDigits.value.join(''))
const isPinComplete = computed(() => /^\d{6}$/.test(pinValue.value))

const profile = computed(() => auth.user?.profile || null)
const schoolName = computed(() => auth.schoolName || 'SIMS Sekolah')
const teacherName = computed(() => auth.displayName || 'Guru')
const teacherNip = computed(() => profile.value?.nip || auth.user?.nip || '-')
const teacherEmail = computed(() => auth.user?.email || '-')
const teacherIdentifier = computed(() => auth.user?.identifier || '-')
const status = computed(() => auth.user?.status || 'active')

const homeroomClass = computed(() => ctx.homeroomClass.value)
const isHomeroomTeacher = computed(() => ctx.isHomeroomTeacher.value)

const subjectsText = computed(() => {
  const list = Array.isArray(ctx.subjects.value) ? ctx.subjects.value : []
  if (list.length === 0) return '-'
  return list.map((s) => s.name).filter(Boolean).join(', ')
})

const additionalDutyText = computed(() => {
  if (isHomeroomTeacher.value && homeroomClass.value?.name) {
    return `Wali Kelas ${homeroomClass.value.name}`
  }
  return 'Guru Mata Pelajaran'
})

const roleSummary = computed(() => {
  const subj = subjectsText.value !== '-' ? `Guru ${subjectsText.value}` : 'Guru'
  if (isHomeroomTeacher.value && homeroomClass.value?.name) {
    return `${subj} • Wali Kelas ${homeroomClass.value.name}`
  }
  return subj
})

const cardFooterRole = computed(() => {
  if (isHomeroomTeacher.value && homeroomClass.value?.name) {
    return `Wali Kelas ${homeroomClass.value.name}`
  }
  return subjectsText.value !== '-' ? subjectsText.value : 'Tenaga Pendidik'
})

const classesCount = computed(() => (Array.isArray(ctx.classes.value) ? ctx.classes.value.length : 0))
const schedulesCount = computed(() => (Array.isArray(ctx.schedules.value) ? ctx.schedules.value.length : 0))

const academicYearShort = computed(() => {
  const ay = ctx.activeAcademicYear.value
  return ay?.year ? `TA ${ay.year}` : ''
})

const initials = computed(() => auth.displayInitials || 'GR')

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
    pwError.value = err?.message || 'Gagal memperbarui kata sandi.'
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

function printCard() {
  window.print()
}

onMounted(async () => {
  try {
    await auth.fetchMe()
  } finally {
    loading.value = false
  }
})
</script>
