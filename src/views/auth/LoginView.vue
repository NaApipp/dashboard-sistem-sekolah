<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-4 lg:p-6">
    <!-- Toast Notification -->
    <div v-if="toast.show" class="fixed top-6 right-6 z-50 flex items-center gap-3 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg border border-slate-700 max-w-md transition-all duration-150">
      <div class="w-8 h-8 rounded-full bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
        <i class="w-4 h-4" data-lucide="check-circle-2">✓</i>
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
            <span class="text-body-sm text-on-surface-subtle hidden sm:inline">— Portal Autentikasi & Akses Peran</span>
          </div>
        </div>

        <!-- Flow Switcher Tabs -->
        <nav class="flex flex-wrap items-center gap-1 bg-surface p-1 rounded-lg border border-border" aria-label="Alur Autentikasi">
          <router-link to="/auth/login" class="px-3 py-1.5 rounded-md text-label-sm transition-colors bg-primary text-on-primary">
            Masuk Akun
          </router-link>
          <router-link to="/auth/lupa-password" class="px-3 py-1.5 rounded-md text-label-sm transition-colors text-on-surface-subtle hover:bg-surface-subtle">
            Lupa Password
          </router-link>
          <router-link to="/auth/reset-password" class="px-3 py-1.5 rounded-md text-label-sm transition-colors text-on-surface-subtle hover:bg-surface-subtle">
            Reset Password
          </router-link>
        </nav>
      </header>

      <!-- Split Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        <!-- Left Dark Navy Brand & Role Context Panel -->
        <aside class="lg:col-span-5 bg-secondary text-on-secondary p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div class="space-y-6">
            <!-- Brand Header -->
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0 font-bold">
                🎓
              </div>
              <div>
                <p class="font-headline text-title-md text-on-secondary leading-tight">SMA Negeri 1 Nusantara</p>
                <p class="text-body-sm text-slate-300">Sistem Informasi Manajemen Sekolah</p>
              </div>
            </div>

            <!-- Visi Sekolah -->
            <div class="space-y-2 pt-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-slate-800 text-accent border border-slate-700">
                <span>🧭 Visi Sekolah</span>
              </span>
              <h1 class="font-headline text-title-lg text-on-secondary leading-snug">
                “Mewujudkan generasi berkarakter unggul, berprestasi akademik, berwawasan global, dan adaptif terhadap teknologi.”
              </h1>
            </div>

            <!-- Misi Sekolah -->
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
              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-lg bg-slate-800 text-accent flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</div>
                <p class="text-body-sm text-slate-300">Mengembangkan potensi akademik, kreativitas, dan karakter siswa secara berkelanjutan.</p>
              </div>
            </div>
          </div>

          <!-- Footer Info -->
          <div class="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-body-sm text-slate-300">
            <span class="font-mono text-mono-sm">SIMS v2.4.0</span>
            <span>TA 2025/2026 • Semester Genap</span>
          </div>
        </aside>

        <!-- Right Interactive Auth Form Panel -->
        <section class="lg:col-span-7 bg-surface p-6 lg:p-8 flex flex-col justify-center">
          <div class="space-y-6 max-w-xl w-full mx-auto">
            <div class="space-y-1">
              <h2 class="font-headline text-headline-md text-text-primary">Masuk ke SIMS</h2>
              <p class="text-body-sm text-on-surface-subtle">Masukkan NIP, NISN, atau Email beserta password akun Anda untuk masuk ke dashboard.</p>
            </div>

            <!-- Login Form -->
            <form @submit.prevent="handleLoginSubmit" class="space-y-4" novalidate>
              <!-- Error Alert -->
              <div v-if="errorMessage" class="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-error text-body-sm">
                <span>⚠️</span>
                <span>{{ errorMessage }}</span>
              </div>

              <div class="space-y-1.5">
                <label for="login-identifier" class="block text-label-md text-text-primary">NIP / NISN / Email</label>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-subtle">🆔</span>
                  <input
                    id="login-identifier"
                    v-model="form.identifier"
                    type="text"
                    required
                    placeholder="Masukkan NIP, NISN, atau email"
                    class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <label for="login-password" class="block text-label-md text-text-primary">Password</label>
                  <router-link to="/auth/lupa-password" class="text-label-sm text-primary hover:underline">
                    Lupa password?
                  </router-link>
                </div>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-subtle">🔒</span>
                  <input
                    id="login-password"
                    v-model="form.password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    placeholder="Masukkan password Anda"
                    class="w-full pl-10 pr-11 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                  <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-subtle hover:text-text-primary p-1" aria-label="Tampilkan atau sembunyikan password">
                    👁️
                  </button>
                </div>
              </div>

              <div class="flex items-center justify-between pt-1">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input v-model="form.remember" type="checkbox" class="w-4 h-4 rounded border-border-strong text-primary focus:ring-primary">
                  <span class="text-body-sm text-on-surface-subtle">Ingat sesi perangkat ini (7 hari)</span>
                </label>
                <button type="button" @click="simulateError" class="text-label-sm text-on-surface-subtle hover:text-text-primary underline decoration-dotted">
                  Uji validasi gagal
                </button>
              </div>

              <button
                type="submit"
                :disabled="loading"
                class="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-semibold text-label-lg flex items-center justify-center gap-2 shadow-sm transition-colors duration-150 disabled:opacity-50"
              >
                <span v-if="loading">Memproses...</span>
                <template v-else>
                  <span>Masuk ke SIMS</span>
                  <span>→</span>
                </template>
              </button>
            </form>

            <!-- Quick Demo Accounts -->
            <div class="p-3.5 rounded-lg bg-surface-subtle border border-border space-y-2">
              <div class="flex items-center gap-2.5">
                <span>✨</span>
                <span class="text-body-sm font-semibold text-text-primary">Akun Uji Coba Cepat (Klik untuk isi):</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button type="button" @click="quickFill('servis@sims.id', 'password123')" class="text-xs py-1.5 px-2 bg-surface rounded border border-border hover:bg-primary hover:text-white transition-colors">Servis</button>
                <button type="button" @click="quickFill('rina.tu@sman1nusantara.sch.id', 'password123')" class="text-xs py-1.5 px-2 bg-surface rounded border border-border hover:bg-primary hover:text-white transition-colors">Admin TU</button>
                <button type="button" @click="quickFill('kepsek@sman1nusantara.sch.id', 'password123')" class="text-xs py-1.5 px-2 bg-surface rounded border border-border hover:bg-primary hover:text-white transition-colors">Kepsek</button>
                <button type="button" @click="quickFill('1234567890', 'password123')" class="text-xs py-1.5 px-2 bg-surface rounded border border-border hover:bg-primary hover:text-white transition-colors">Siswa</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  identifier: '198704122011012008',
  password: 'password123',
  remember: true
})

const loading = ref(false)
const errorMessage = ref('')
const showPassword = ref(false)

const toast = reactive({
  show: false,
  title: '',
  desc: ''
})

function showToast(title, desc) {
  toast.title = title
  toast.desc = desc
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 4000)
}

function simulateError() {
  errorMessage.value = 'Kombinasi NIP / NISN dan password tidak sesuai. Sisa percobaan: 4 kali.'
}

function quickFill(id, pw) {
  form.identifier = id
  form.password = pw
  errorMessage.value = ''
}

async function handleLoginSubmit() {
  if (!form.identifier || !form.password) {
    errorMessage.value = 'Mohon lengkapi NIP / NISN dan password Anda.'
    return
  }

  loading.value = true
  errorMessage.value = ''
  try {
    const user = await authStore.login({ email: form.identifier, password: form.password }, form.remember)
    showToast('Autentikasi Berhasil', `Mengarahkan ke dashboard ${user.role}...`)
    const redirect = route.query.redirect || authStore.getDashboardRouteForRole(user.role)
    setTimeout(() => {
      router.push(redirect)
    }, 1000)
  } catch (err) {
    errorMessage.value = err.message || 'Gagal masuk. Periksa kembali NIP/NISN/Email dan kata sandi.'
  } finally {
    loading.value = false
  }
}
</script>
