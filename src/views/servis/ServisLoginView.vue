<template>
  <div class="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-5xl rounded-2xl border border-border bg-surface shadow-xl overflow-hidden">
      <!-- macOS Window Title Bar -->
      <div class="px-5 py-3 bg-surface-subtle/60 border-b border-border flex items-center justify-between gap-4">
        <div class="flex items-center gap-4 min-w-0">
          <div class="flex items-center gap-2 shrink-0" aria-hidden="true">
            <span class="w-3 h-3 rounded-full bg-macos-close"></span>
            <span class="w-3 h-3 rounded-full bg-macos-minimize"></span>
            <span class="w-3 h-3 rounded-full bg-macos-maximize"></span>
          </div>
          <span class="font-label text-label-md text-text-primary truncate">
            SIMS Service — <span class="font-normal text-text-secondary">Super Service Console</span>
          </span>
        </div>

        <div class="inline-flex items-center p-1 rounded-lg bg-surface border border-border shrink-0">
          <span class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm">
            Masuk Akun
          </span>
          <router-link
            to="/super-service/lupa-password"
            class="px-3 py-1 rounded-md font-label text-label-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Lupa Password
          </router-link>
        </div>
      </div>

      <!-- 2-Column Body -->
      <div class="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
        <!-- Left Dark Info Panel -->
        <div class="lg:col-span-5 bg-secondary text-on-secondary p-8 flex flex-col justify-between gap-8">
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-accent text-on-accent flex items-center justify-center shrink-0">
                <Terminal class="w-5 h-5" />
              </div>
              <div>
                <div class="font-headline text-title-md text-on-secondary leading-tight">SIMS Service</div>
                <div class="font-body text-label-sm text-accent">Super Service Console</div>
              </div>
            </div>

            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent font-label text-label-sm">
              <Shield class="w-3.5 h-3.5" />
              Lingkungan: Service Mode
            </div>

            <h1 class="font-display text-[22px] leading-snug font-bold text-on-secondary">
              Kendali terpusat untuk manajemen tenant sekolah dan provisioning admin.
            </h1>

            <div class="space-y-3 pt-2">
              <div class="font-label text-[11px] uppercase tracking-wider text-accent font-semibold">
                Cakupan Operasi
              </div>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-full bg-surface/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 class="w-3.5 h-3.5 text-accent" />
                </div>
                <p class="font-body text-body-sm text-border-strong leading-relaxed">
                  Pengelolaan tenant sekolah aktif, masa trial, serta monitoring akun sekolah.
                </p>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-full bg-surface/10 flex items-center justify-center shrink-0 mt-0.5">
                  <FilePlus2 class="w-3.5 h-3.5 text-accent" />
                </div>
                <p class="font-body text-body-sm text-border-strong leading-relaxed">
                  Pembuatan akun Admin Sekolah (TU), unggah logo, dan bahan kop surat resmi.
                </p>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-7 h-7 rounded-full bg-surface/10 flex items-center justify-center shrink-0 mt-0.5">
                  <SlidersHorizontal class="w-3.5 h-3.5 text-accent" />
                </div>
                <p class="font-body text-body-sm text-border-strong leading-relaxed">
                  Konfigurasi paket fitur modul akademik dan pengelolaan akun Superadmin.
                </p>
              </div>
            </div>
          </div>

          <div class="pt-5 border-t border-surface/10 flex items-center justify-between text-label-sm text-border-strong">
            <span class="font-mono">Service Console v4.2</span>
            <span class="inline-flex items-center gap-1.5">
              <Lock class="w-3.5 h-3.5 text-accent" />
              Akses Tim Internal
            </span>
          </div>
        </div>

        <!-- Right Form Panel -->
        <div class="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div class="max-w-md w-full mx-auto space-y-6">
            <div>
              <h2 class="font-display text-headline-md text-text-primary">Masuk ke Super Service</h2>
              <p class="font-body text-body-sm text-text-secondary mt-1">
                Masukkan email engineer dan kata sandi untuk mengakses konsol.
              </p>
            </div>

            <div
              v-if="errorMessage"
              class="px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-body-sm font-medium"
            >
              {{ errorMessage }}
            </div>

            <form @submit.prevent="handleLogin" class="space-y-4">
              <div>
                <label class="block font-label text-label-sm text-text-primary mb-1.5">
                  Username atau Email Engineer <span class="text-error">*</span>
                </label>
                <div class="relative">
                  <Mail class="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="email"
                    type="text"
                    required
                    placeholder="superservice atau superservice@sims.id"
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-surface-subtle/40 text-body-md text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="font-label text-label-sm text-text-primary">
                    Kata Sandi <span class="text-error">*</span>
                  </label>
                  <router-link to="/super-service/lupa-password" class="font-label text-label-sm text-primary hover:underline">
                    Lupa kata sandi?
                  </router-link>
                </div>
                <div class="relative">
                  <Lock class="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="password"
                    :type="showPassword ? 'text' : 'password'"
                    required
                    placeholder="••••••••••••••"
                    class="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-surface-subtle/40 text-body-md text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                  />
                  <button
                    @click="showPassword = !showPassword"
                    type="button"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    <EyeOff v-if="showPassword" class="w-4 h-4" />
                    <Eye v-else class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <label class="flex items-center gap-2.5 cursor-pointer pt-1">
                <input
                  v-model="rememberSession"
                  type="checkbox"
                  class="w-4 h-4 rounded border-border-strong text-primary focus:ring-primary/20"
                />
                <span class="font-body text-body-sm text-text-secondary">Pertahankan sesi di perangkat ini</span>
              </label>

              <button
                type="submit"
                :disabled="loading"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn class="w-4 h-4" />
                {{ loading ? 'Memverifikasi...' : 'Masuk ke Super Service' }}
              </button>
            </form>

            <div class="pt-4 border-t border-border flex items-center justify-between text-body-sm">
              <span class="text-text-secondary">Bukan tim Super Service?</span>
              <router-link :to="`/${defaultSlug}/auth/login`" class="font-label text-primary hover:underline">
                Masuk Portal Sekolah
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { getActiveSchoolSlug } from '../../services/http'
import {
  Terminal,
  Shield,
  Building2,
  FilePlus2,
  SlidersHorizontal,
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberSession = ref(true)
const loading = ref(false)
const errorMessage = ref('')

const defaultSlug = getActiveSchoolSlug()

async function handleLogin() {
  if (!email.value || !password.value) {
    errorMessage.value = 'Username/email engineer dan kata sandi wajib diisi.'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    await authStore.loginSuperService({
      identifier: email.value,
      password: password.value,
    })
    const redirectPath = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/super-service')
      ? route.query.redirect
      : '/super-service'
    router.push(redirectPath)
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal masuk ke Super Service Console. Periksa kredensial Anda.'
  } finally {
    loading.value = false
  }
}
</script>
