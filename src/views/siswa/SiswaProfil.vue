<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Loading -->
    <div v-if="loading" class="bg-surface border border-border rounded-xl p-12 text-center font-body text-body-sm text-text-secondary">
      Memuat profil siswa...
    </div>

    <template v-else>
      <!-- Header Profil Singkat -->
      <section class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-md">
          <span class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-headline-md shrink-0">
            {{ initials }}
          </span>
          <div class="flex flex-col">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="font-headline text-title-lg text-text-primary">{{ studentName }}</h2>
              <span
                class="px-2.5 py-0.5 rounded-full font-label text-label-sm"
                :class="status === 'active' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle'"
              >
                {{ status === 'active' ? 'Status: Aktif' : `Status: ${status}` }}
              </span>
            </div>
            <p class="font-body text-body-sm text-text-secondary">
              NISN {{ studentNisn }} • Kelas {{ className }}
            </p>
            <p class="font-label text-label-sm text-primary mt-0.5">{{ schoolName }}</p>
          </div>
        </div>
        <button
          type="button"
          @click="printCard"
          class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer flex items-center gap-2 self-start sm:self-center shrink-0 print:hidden"
        >
          <Printer class="w-4 h-4 text-primary" />
          <span>Cetak Kartu Pelajar</span>
        </button>
      </section>

      <!-- Grid Biodata & Kartu Pelajar -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <!-- Biodata Resmi -->
        <article class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between border-b border-border pb-3">
            <h3 class="font-headline text-title-md text-text-primary">Biodata Resmi Peserta Didik</h3>
            <span class="px-2 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
              Data Server
            </span>
          </div>
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-sm">
            <div>
              <dt class="text-label-sm text-text-secondary">NISN</dt>
              <dd class="font-mono text-mono-sm text-text-primary mt-0.5">{{ studentNisn }}</dd>
            </div>
            <div>
              <dt class="text-label-sm text-text-secondary">Jenis Kelamin</dt>
              <dd class="font-label text-label-md text-text-primary mt-0.5">{{ genderLabel }}</dd>
            </div>
            <div>
              <dt class="text-label-sm text-text-secondary">Email Akun</dt>
              <dd class="font-label text-label-md text-text-primary mt-0.5 break-all">{{ auth.user?.email || '-' }}</dd>
            </div>
            <div>
              <dt class="text-label-sm text-text-secondary">Identifier Login</dt>
              <dd class="font-mono text-mono-sm text-text-primary mt-0.5">{{ auth.user?.identifier || '-' }}</dd>
            </div>
            <div v-if="extendedStudent?.birthPlace || extendedStudent?.tanggal_lahir">
              <dt class="text-label-sm text-text-secondary">Tempat / Tgl Lahir</dt>
              <dd class="font-label text-label-md text-text-primary mt-0.5">
                {{ [extendedStudent.birthPlace, extendedStudent.tanggal_lahir].filter(Boolean).join(', ') }}
              </dd>
            </div>
            <div v-if="extendedStudent?.religion">
              <dt class="text-label-sm text-text-secondary">Agama</dt>
              <dd class="font-label text-label-md text-text-primary mt-0.5">{{ extendedStudent.religion }}</dd>
            </div>
            <div v-if="extendedStudent?.phone">
              <dt class="text-label-sm text-text-secondary">No. Telepon</dt>
              <dd class="font-mono text-mono-sm text-text-primary mt-0.5">{{ extendedStudent.phone }}</dd>
            </div>
            <div v-if="extendedStudent?.address" class="sm:col-span-2">
              <dt class="text-label-sm text-text-secondary">Alamat</dt>
              <dd class="font-label text-label-md text-text-primary mt-0.5">{{ extendedStudent.address }}</dd>
            </div>
          </dl>
          <p class="font-body text-label-sm text-on-surface-subtle bg-surface-subtle p-3 rounded-lg">
            Perubahan data biodata, email, maupun reset kata sandi siswa dikelola oleh Admin Sekolah / Tata Usaha.
          </p>
        </article>

        <!-- Kartu Pelajar Digital -->
        <div class="flex flex-col gap-gutter-md">
          <article class="p-6 rounded-xl bg-gradient-to-br from-primary to-blue-800 text-on-primary shadow-md flex flex-col justify-between min-h-[210px]">
            <div class="flex justify-between items-center gap-2">
              <span class="font-label text-label-sm uppercase tracking-wider text-blue-100">Kartu Pelajar Digital</span>
              <span class="px-2.5 py-0.5 rounded-full bg-white/20 font-label text-label-sm truncate">{{ schoolName }}</span>
            </div>
            <div class="space-y-1 my-4">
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
            class="bg-surface border border-warning/40 rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-md print:hidden"
          >
            <div class="border-b border-border pb-3">
              <h3 class="font-headline text-title-md text-text-primary">Wajib Ganti Kata Sandi Awal</h3>
              <p class="font-body text-body-sm text-text-secondary">
                Akun Anda masih menggunakan kata sandi sementara. Silakan buat kata sandi baru.
              </p>
            </div>
            <div v-if="pwError" class="p-3 rounded-lg bg-red-50 text-error font-body text-body-sm">{{ pwError }}</div>
            <div v-if="pwSuccess" class="p-3 rounded-lg bg-success-soft text-on-success-soft font-body text-body-sm">{{ pwSuccess }}</div>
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
                class="rounded-md border border-border bg-background px-3 py-2 font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary"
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
                class="rounded-md border border-border bg-background px-3 py-2 font-mono text-body-sm text-text-primary focus:border-primary focus:ring-primary"
              />
            </label>
            <div class="flex justify-end">
              <button
                type="submit"
                :disabled="pwSaving"
                class="px-4 py-2 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
              >
                {{ pwSaving ? 'Menyimpan...' : 'Simpan Kata Sandi Baru' }}
              </button>
            </div>
          </form>

          <!-- Info Keamanan Akun Siswa -->
          <article v-else class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-2 print:hidden">
            <h3 class="font-headline text-title-md text-text-primary">Keamanan Akun</h3>
            <p class="font-body text-body-sm text-text-secondary">
              Fitur Security PIN dan lupa sandi mandiri hanya tersedia untuk akun Admin Sekolah pada API saat ini. Jika lupa kata sandi, silakan minta reset kepada Admin Sekolah / TU.
            </p>
          </article>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, onMounted } from 'vue'
import { Printer } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { firstLoginChange } from '../../services/api/auth'
import { getStudentReportCards } from '../../services/api/siswaPortal'

const auth = useAuthStore()
const ctx = inject('siswaContext')

const loading = ref(true)
const extendedStudent = ref(null)

const pwForm = reactive({ currentPassword: '', newPassword: '' })
const pwSaving = ref(false)
const pwError = ref('')
const pwSuccess = ref('')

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

function printCard() {
  window.print()
}

onMounted(async () => {
  try {
    await Promise.allSettled([
      auth.fetchMe(),
      getStudentReportCards().then((res) => {
        const list = Array.isArray(res) ? res : res?.data || []
        if (list[0]?.student) extendedStudent.value = list[0].student
      }),
    ])
  } finally {
    loading.value = false
  }
})
</script>
