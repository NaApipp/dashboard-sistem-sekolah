<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-4 lg:p-6">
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

    <main class="w-full max-w-6xl mx-auto bg-surface rounded-2xl border border-border shadow-xl overflow-hidden">
      <header class="bg-surface-subtle border-b border-border px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-3">
          <div class="h-4 w-px bg-border-strong hidden sm:block"></div>
          <div class="flex items-center gap-2">
            <span class="text-label-md font-semibold text-text-primary">SIMS</span>
            <span class="text-body-sm text-on-surface-subtle hidden sm:inline">— Portal Autentikasi & Akses Peran</span>
          </div>
        </div>

        <nav class="flex flex-wrap items-center gap-1 bg-surface p-1 rounded-lg border border-border" aria-label="Alur Autentikasi">
          <router-link :to="tenantPath('/auth/login')" class="px-3 py-1.5 rounded-md text-label-sm transition-colors bg-primary text-on-primary">
            Masuk Akun
          </router-link>
          <router-link :to="tenantPath('/auth/lupa-password')" class="px-3 py-1.5 rounded-md text-label-sm transition-colors text-on-surface-subtle hover:bg-surface-subtle">
            Lupa Password
          </router-link>
        </nav>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        <aside class="lg:col-span-5 bg-secondary text-on-secondary p-6 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm shrink-0 font-bold overflow-hidden border border-slate-700/60">
                <img
                  v-if="schoolProfile.logo_sekolah"
                  :src="schoolProfile.logo_sekolah"
                  :alt="`Logo ${displaySchoolName}`"
                  class="w-full h-full object-contain bg-white p-1"
                />
                <span v-else>🎓</span>
              </div>
              <div class="min-w-0">
                <p class="font-headline text-title-md text-on-secondary leading-tight truncate">{{ displaySchoolName }}</p>
                <p class="text-body-sm text-slate-300 truncate">
                  {{ schoolProfile.npsn ? `NPSN ${schoolProfile.npsn} • ` : '' }}Sistem Informasi Manajemen Sekolah
                </p>
              </div>
            </div>

            <div class="space-y-2 pt-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-slate-800 text-accent border border-slate-700">
                <span>🛡️ Platform Terpadu</span>
              </span>
              <h1 class="font-headline text-title-lg text-on-secondary leading-snug">
                Portal Manajemen dan Akademik Multi-Tenant Sekolah Terintegrasi.
              </h1>
              <p v-if="schoolProfile.alamatLengkap" class="text-body-sm text-slate-300 leading-relaxed">
                {{ schoolProfile.alamatLengkap }}
              </p>
            </div>

            <!-- Visi & Misi Sekolah dari GET /public/school-profile -->
            <div v-if="profileLoading" class="space-y-2 pt-2">
              <div class="h-4 w-24 bg-slate-800 rounded animate-pulse"></div>
              <div class="h-14 w-full bg-slate-800/70 rounded-xl animate-pulse"></div>
            </div>
            <div
              v-else-if="schoolProfile.visi || misiList.length > 0"
              class="rounded-xl bg-slate-800/70 border border-slate-700/80 p-4 space-y-3"
            >
              <div v-if="schoolProfile.visi" class="space-y-1">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-accent">Visi Sekolah</p>
                <p class="text-body-sm text-slate-100 leading-relaxed">{{ schoolProfile.visi }}</p>
              </div>
              <div v-if="misiList.length > 0" class="space-y-1.5" :class="schoolProfile.visi ? 'pt-2 border-t border-slate-700/80' : ''">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-accent">Misi Sekolah</p>
                <ul class="space-y-1 text-body-sm text-slate-200 list-disc pl-4">
                  <li v-for="(item, idx) in misiList" :key="idx" class="leading-relaxed">{{ item }}</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-body-sm text-slate-300">
            <span class="font-mono text-mono-sm">SIMS v2.4.0</span>
            <span>TA 2025/2026 • Semester Genap</span>
          </div>
        </aside>

        <section class="lg:col-span-7 bg-surface p-6 lg:p-8 flex flex-col justify-center">
          <div class="space-y-6 max-w-xl w-full mx-auto">
            <div class="space-y-1">
              <h2 class="font-headline text-headline-md text-text-primary">Masuk ke SIMS</h2>
              <p class="text-body-sm text-on-surface-subtle">Masukkan NIP, NISN, atau email beserta password akun Anda untuk masuk ke dashboard.</p>
            </div>

            <form @submit.prevent="handleLoginSubmit" class="space-y-4" novalidate>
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
                    placeholder="Masukkan NIP, NISN, atau email Anda"
                    class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-surface text-body-md text-text-primary placeholder:text-on-surface-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  >
                </div>
              </div>

              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <label for="login-password" class="block text-label-md text-text-primary">Password</label>
                  <router-link :to="tenantPath('/auth/lupa-password')" class="text-label-sm text-primary hover:underline">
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
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { http } from '../../services/http'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const profileLoading = ref(false)
const schoolProfile = ref({
  schoolName: '',
  npsn: '',
  logo_sekolah: '',
  visi: '',
  misi: [],
  alamatLengkap: '',
})

const displaySchoolName = computed(() => schoolProfile.value.schoolName || auth.schoolName)
const misiList = computed(() => {
  const m = schoolProfile.value.misi
  if (Array.isArray(m)) return m.map((s) => String(s || '').trim()).filter(Boolean)
  if (typeof m === 'string') return m.split('\n').map((s) => s.trim()).filter(Boolean)
  return []
})

async function fetchPublicSchoolProfile() {
  profileLoading.value = true
  try {
    const data = await http('/public/school-profile')
    if (data && typeof data === 'object') {
      schoolProfile.value = {
        schoolName: data.schoolName || '',
        npsn: data.npsn || '',
        logo_sekolah: data.logo_sekolah || '',
        visi: data.visi || '',
        misi: data.misi || [],
        alamatLengkap: data.alamatLengkap || '',
      }
      if (data.schoolName) {
        document.title = `Masuk — ${data.schoolName} | SIMS`
      }
    }
  } catch {
    // Tetap tampilkan halaman login dengan fallback nama sekolah dari slug jika profil belum diisi
  } finally {
    profileLoading.value = false
  }
}

onMounted(() => {
  fetchPublicSchoolProfile()
})

const form = reactive({
  identifier: '',
  password: ''
})

const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')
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

async function handleLoginSubmit() {
  if (!form.identifier || !form.password) {
    errorMessage.value = 'Mohon lengkapi NIP / NISN / email dan password Anda.'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const user = await auth.login({
      identifier: form.identifier,
      password: form.password
    })

    showToast('Autentikasi Berhasil', `Mengarahkan ke dashboard ${user.role || 'pengguna'}...`)
    const redirectPath = user.mustSetPassword 
      ? `/${route.params.schoolSlug || 'sma-testing'}/auth/reset-password` 
      : (route.query.redirect || auth.getDashboardRouteForRole(user.role, route.params.schoolSlug))
    setTimeout(() => {
      router.replace(redirectPath)
    }, 800)
  } catch (err) {
    errorMessage.value = err.message || 'Gagal masuk. Periksa kembali NIP/NISN dan password Anda.'
  } finally {
    loading.value = false
  }
}
</script>
