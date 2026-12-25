<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-4 lg:p-6">
    <!-- Toast Notification -->
    <div v-if="toast.show" class="fixed top-6 right-6 z-50 flex items-center gap-3 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg border border-slate-700 max-w-md transition-all duration-150">
      <div class="w-8 h-8 rounded-full bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
        ✓
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-label-md font-semibold text-on-secondary">{{ toast.title }}</p>
        <p class="text-body-sm text-slate-300">{{ toast.desc }}</p>
      </div>
      <button type="button" @click="toast.show = false" class="text-slate-300 hover:text-on-secondary p-1 rounded" aria-label="Tutup notifikasi">
        ✕
      </button>
    </div>

    <!-- Main macOS Application Window -->
    <main class="w-full max-w-6xl mx-auto bg-surface rounded-2xl border border-border shadow-xl overflow-hidden">
      <!-- macOS Window Chrome -->
      <header class="bg-surface-subtle border-b border-border px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2" aria-hidden="true">
            <span class="w-3 h-3 rounded-full bg-macos-close inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-macos-minimize inline-block"></span>
            <span class="w-3 h-3 rounded-full bg-macos-maximize inline-block"></span>
          </div>
          <div class="h-4 w-px bg-border-strong hidden sm:block"></div>
          <div class="flex items-center gap-2">
            <span class="text-label-md font-semibold text-text-primary">SIMS</span>
            <span class="text-body-sm text-on-surface-subtle hidden sm:inline">— Pemulihan Kata Sandi</span>
          </div>
        </div>

        <nav class="flex flex-wrap items-center gap-1 bg-surface p-1 rounded-lg border border-border" aria-label="Alur Autentikasi">
          <router-link to="/auth/login" class="px-3 py-1.5 rounded-md text-label-sm transition-colors text-on-surface-subtle hover:bg-surface-subtle">
            Masuk Akun
          </router-link>
          <router-link to="/auth/lupa-password" class="px-3 py-1.5 rounded-md text-label-sm transition-colors bg-primary text-on-primary">
            Lupa Password
          </router-link>
        </nav>
      </header>

      <!-- Split Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        <!-- Left Panel -->
        <aside class="lg:col-span-5 bg-secondary text-on-secondary p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0 font-bold">
                🎓
              </div>
              <div>
                <p class="font-headline text-title-md text-on-secondary leading-tight">SMA Negeri 1 Nusantara</p>
                <p class="text-body-sm text-slate-300">Sistem Informasi Manajemen Sekolah</p>
              </div>
            </div>

            <div class="space-y-2 pt-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-slate-800 text-accent border border-slate-700">
                <span>🧭 Visi Sekolah</span>
              </span>
              <h1 class="font-headline text-title-lg text-on-secondary leading-snug">
                “Mewujudkan generasi berkarakter unggul, berprestasi akademik, berwawasan global, dan adaptif terhadap teknologi.”
              </h1>
            </div>

            <div class="space-y-3 pt-4 border-t border-slate-800">
              <p class="text-label-sm uppercase tracking-wider text-accent">Misi Sekolah</p>
              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-slate-800 text-accent flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</div>
                <p class="text-body-sm text-slate-300">Menyelenggarakan pembelajaran aktif yang terintegrasi dengan teknologi dan literasi digital.</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-slate-800 text-accent flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</div>
                <p class="text-body-sm text-slate-300">Membangun tata kelola sekolah yang transparan, disiplin, dan kolaboratif bagi seluruh warga sekolah.</p>
              </div>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-body-sm text-slate-300">
            <span class="font-mono text-mono-sm">SIMS v2.4.0</span>
            <span>TA 2025/2026 • Semester Genap</span>
          </div>
        </aside>

        <!-- Right Panel: Step 1 Verifikasi or Step 2 Reset -->
        <section class="lg:col-span-7 bg-surface p-6 lg:p-8 flex flex-col justify-center">
          
          <!-- STEP 1: Verifikasi NISN / NIP & Tanggal Lahir -->
          <div v-if="step === 'verify'" class="space-y-6 max-w-xl w-full mx-auto">
            <div class="space-y-1">
              <router-link to="/auth/login" class="inline-flex items-center gap-1.5 text-label-sm text-on-surface-subtle hover:text-text-primary mb-2">
                ← Kembali ke Halaman Masuk
              </router-link>
              <h2 class="font-headline text-headline-md text-text-primary">Lupa Password</h2>
              <p class="text-body-sm text-on-surface-subtle">Masukkan NISN atau NIP beserta tanggal, bulan, dan tahun lahir Anda. Jika data cocok, Anda dapat langsung mengganti password.</p>
            </div>

            <form @submit.prevent="handleVerifySubmit" class="space-y-4" novalidate>
              <div v-if="errorMessage" class="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-error text-body-sm">
                <span>⚠️</span>
                <span>{{ errorMessage }}</span>
              </div>

              <div class="space-y-1.5">
                <label for="forgot-identifier" class="block text-label-md text-text-primary">NISN (Siswa) / NIP (Guru & Staf)</label>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-subtle">🆔</span>
                  <input
                    id="forgot-identifier"
                    v-model="forgotForm.identifier"
                    type="text"
                    required
                    placeholder="Masukkan NISN atau NIP terdaftar"
                    class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                </div>
              </div>

              <div class="space-y-1.5">
                <span class="block text-label-md text-text-primary">Tanggal, Bulan & Tahun Lahir</span>
                <div class="grid grid-cols-3 gap-3">
                  <div>
                    <input v-model="forgotForm.day" type="number" min="1" max="31" placeholder="Tgl (DD)" class="w-full px-3 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                  </div>
                  <div>
                    <select v-model="forgotForm.month" class="w-full px-3 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                      <option value="01">Januari</option>
                      <option value="02">Februari</option>
                      <option value="03">Maret</option>
                      <option value="04">April</option>
                      <option value="05">Mei</option>
                      <option value="06">Juni</option>
                      <option value="07">Juli</option>
                      <option value="08">Agustus</option>
                      <option value="09">September</option>
                      <option value="10">Oktober</option>
                      <option value="11">November</option>
                      <option value="12">Desember</option>
                    </select>
                  </div>
                  <div>
                    <input v-model="forgotForm.year" type="number" min="1950" max="2020" placeholder="Tahun (YYYY)" class="w-full px-3 py-2.5 rounded-lg border border-border bg-surface font-mono text-body-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary">
                  </div>
                </div>
              </div>

              <div class="p-3.5 rounded-lg bg-primary-soft border border-blue-200 text-on-primary-soft text-body-sm flex items-start gap-2.5">
                <span>🛡️</span>
                <span>Sistem mencocokkan NISN/NIP dan tanggal lahir dengan data induk sekolah. Jika sesuai, form ganti password baru akan langsung terbuka.</span>
              </div>

              <div class="flex items-center justify-between pt-1">
                <span class="text-body-sm text-on-surface-subtle">Contoh data cocok: <code class="font-mono text-mono-sm text-text-primary">0084129901</code> • 14 Mei 2009</span>
                <button type="button" @click="fillValidDemo" class="text-label-sm text-on-surface-subtle hover:text-text-primary underline decoration-dotted">
                  Isi demo valid
                </button>
              </div>

              <button type="submit" class="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg flex items-center justify-center gap-2 shadow-sm transition-colors duration-150">
                <span>Verifikasi Data & Ganti Password</span>
                <span>→</span>
              </button>
            </form>
          </div>

          <!-- STEP 2: Ganti Password Baru -->
          <div v-else-if="step === 'reset'" class="space-y-6 max-w-xl w-full mx-auto">
            <div class="space-y-2">
              <button @click="step = 'verify'" class="inline-flex items-center gap-1.5 text-label-sm text-on-surface-subtle hover:text-text-primary mb-1">
                ← Kembali ke Verifikasi Data
              </button>
              <div>
                <span class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-success-soft text-on-success-soft text-label-sm">
                  <span>✓</span>
                  <span>Data Cocok • {{ verifiedUser.name }} ({{ verifiedUser.id }})</span>
                </span>
              </div>
              <h2 class="font-headline text-headline-md text-text-primary">Buat Password Baru</h2>
              <p class="text-body-sm text-on-surface-subtle">Verifikasi NISN / NIP berhasil. Silakan masukkan password baru untuk akun SIMS Anda.</p>
            </div>

            <form @submit.prevent="handleResetSubmit" class="space-y-4" novalidate>
              <div v-if="errorMessage" class="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-error text-body-sm">
                <span>⚠️</span>
                <span>{{ errorMessage }}</span>
              </div>

              <div class="space-y-1.5">
                <label for="reset-new-password" class="block text-label-md text-text-primary">Password Baru</label>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-subtle">🔒</span>
                  <input
                    id="reset-new-password"
                    v-model="resetForm.password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    @input="checkStrength(resetForm.password)"
                    placeholder="Minimal 8 karakter kombinasi"
                    class="w-full pl-10 pr-11 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                  <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-subtle hover:text-text-primary p-1">
                    👁️
                  </button>
                </div>
                <div class="flex items-center gap-2 pt-1">
                  <div class="flex-1 h-1.5 rounded-full bg-surface-subtle overflow-hidden">
                    <div :class="strengthBarClass" class="h-full transition-all duration-150"></div>
                  </div>
                  <span class="text-label-sm text-on-surface-subtle">{{ strengthLabel }}</span>
                </div>
              </div>

              <div class="space-y-1.5">
                <label for="reset-confirm-password" class="block text-label-md text-text-primary">Konfirmasi Password Baru</label>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-subtle">✓</span>
                  <input
                    id="reset-confirm-password"
                    v-model="resetForm.confirmPassword"
                    :type="showConfirmPassword ? 'text' : 'password'"
                    required
                    placeholder="Ketik ulang password baru Anda"
                    class="w-full pl-10 pr-11 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                  <button type="button" @click="showConfirmPassword = !showConfirmPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-subtle hover:text-text-primary p-1">
                    👁️
                  </button>
                </div>
              </div>

              <div class="flex items-center gap-3 pt-2">
                <button type="button" @click="step = 'verify'" class="px-4 py-2.5 rounded-lg border border-border bg-surface hover:bg-surface-subtle text-label-lg text-text-primary">
                  Batal
                </button>
                <button type="submit" class="flex-1 py-2.5 px-4 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg flex items-center justify-center gap-2 shadow-sm transition-colors">
                  <span>Simpan Password Baru</span>
                </button>
              </div>
            </form>
          </div>

          <!-- STEP 3: Sukses -->
          <div v-else class="space-y-6 max-w-xl w-full mx-auto text-center">
            <div class="w-14 h-14 rounded-2xl bg-success-soft text-success flex items-center justify-center mx-auto text-2xl">
              ✓
            </div>
            <div class="space-y-2">
              <h2 class="font-headline text-headline-md text-text-primary">Password Berhasil Diperbarui</h2>
              <p class="text-body-md text-on-surface-subtle">Kata sandi akun <span class="font-mono text-mono-sm text-text-primary">{{ verifiedUser.id }}</span> telah diganti. Silakan masuk kembali.</p>
            </div>
            <router-link to="/auth/login" class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg shadow-sm">
              <span>Masuk ke SIMS Sekarang</span>
              <span>→</span>
            </router-link>
          </div>

        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const step = ref('verify') // 'verify', 'reset', 'success'
const errorMessage = ref('')

const forgotForm = reactive({
  identifier: '0084129901',
  day: '14',
  month: '05',
  year: '2009'
})

const resetForm = reactive({
  password: '',
  confirmPassword: ''
})

const verifiedUser = reactive({
  id: '',
  name: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const strengthLabel = ref('Belum diisi')
const strengthBarClass = ref('w-1/3 bg-border-strong')

const toast = reactive({
  show: false,
  title: '',
  desc: ''
})

const RECOVERY_ACCOUNTS = {
  '0084129901': { name: 'Nadia Putri (Siswa)', dob: '14-05-2009' },
  '0091234410': { name: 'Rafi Pratama (Siswa)', dob: '22-08-2010' },
  '198604122010012014': { name: 'Ratna Dewi, S.Pd (Guru)', dob: '12-04-1986' },
  '198907192014021003': { name: 'Ahmad Fauzi, M.Pd (Guru)', dob: '19-07-1989' }
}

function showToast(title, desc) {
  toast.title = title
  toast.desc = desc
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 4000)
}

function fillValidDemo() {
  forgotForm.identifier = '0084129901'
  forgotForm.day = '14'
  forgotForm.month = '05'
  forgotForm.year = '2009'
  errorMessage.value = ''
}

function handleVerifySubmit() {
  const idVal = forgotForm.identifier.trim()
  const dayVal = String(forgotForm.day).padStart(2, '0')
  const dobInput = `${dayVal}-${forgotForm.month}-${forgotForm.year}`

  const match = RECOVERY_ACCOUNTS[idVal]
  if (!match || match.dob !== dobInput) {
    errorMessage.value = 'Data NISN / NIP dan tanggal lahir tidak cocok dengan data induk sekolah.'
    return
  }

  errorMessage.value = ''
  verifiedUser.id = idVal
  verifiedUser.name = match.name
  showToast('Data Cocok', 'Identitas terverifikasi. Silakan buat password baru.')
  step.value = 'reset'
}

function checkStrength(val) {
  if (!val) {
    strengthBarClass.value = 'w-1/3 bg-border-strong'
    strengthLabel.value = 'Belum diisi'
  } else if (val.length < 6) {
    strengthBarClass.value = 'w-1/3 bg-error'
    strengthLabel.value = 'Lemah'
  } else if (val.length < 10) {
    strengthBarClass.value = 'w-2/3 bg-primary'
    strengthLabel.value = 'Kuat'
  } else {
    strengthBarClass.value = 'w-full bg-success'
    strengthLabel.value = 'Sangat Kuat'
  }
}

function handleResetSubmit() {
  if (resetForm.password.length < 8) {
    errorMessage.value = 'Password baru minimal harus 8 karakter.'
    return
  }
  if (resetForm.password !== resetForm.confirmPassword) {
    errorMessage.value = 'Konfirmasi password baru tidak sama.'
    return
  }

  errorMessage.value = ''
  step.value = 'success'
  showToast('Password Diperbarui', 'Kata sandi berhasil disimpan.')
}
</script>
