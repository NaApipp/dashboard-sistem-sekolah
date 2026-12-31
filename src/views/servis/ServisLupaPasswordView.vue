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
            SIMS Service — <span class="font-normal text-text-secondary">Pemulihan Kata Sandi</span>
          </span>
        </div>

        <div class="inline-flex items-center p-1 rounded-lg bg-surface border border-border shrink-0">
          <router-link
            to="/super-service/login"
            class="px-3 py-1 rounded-md font-label text-label-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Masuk Akun
          </router-link>
          <span class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm">
            Lupa Password
          </span>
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
              Pemulihan akses cepat dengan verifikasi PIN keamanan 6 digit.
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

        <!-- Right Recovery Form Panel -->
        <div class="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          <div class="max-w-md w-full mx-auto space-y-5">
            <router-link
              to="/super-service/login"
              class="inline-flex items-center gap-1.5 font-label text-label-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft class="w-4 h-4" />
              Kembali ke Halaman Masuk
            </router-link>

            <div>
              <h2 class="font-display text-headline-md text-text-primary">Lupa Password</h2>
              <p class="font-body text-body-sm text-text-secondary mt-1 leading-relaxed">
                Masukkan email engineer dan PIN keamanan 6 digit Anda. Jika cocok, Anda dapat langsung membuat kata sandi baru.
              </p>
            </div>

            <div
              v-if="errorMessage"
              class="px-4 py-3 rounded-xl bg-error/10 border border-error/20 text-error text-body-sm font-medium"
            >
              {{ errorMessage }}
            </div>

            <div
              v-if="successReset"
              class="p-4 rounded-xl bg-success-soft text-on-success-soft border border-success/20 space-y-2"
            >
              <div class="font-label text-label-md">Kata Sandi Berhasil Diperbarui</div>
              <p class="font-body text-body-sm">
                Silakan masuk kembali ke Super Service Console menggunakan kata sandi baru Anda.
              </p>
              <router-link
                to="/super-service/login"
                class="inline-flex items-center gap-1.5 font-label text-label-sm underline pt-1"
              >
                Lanjut ke Halaman Masuk
              </router-link>
            </div>

            <!-- Step 1: Email + 6-digit PIN -->
            <form v-else-if="!pinVerified" @submit.prevent="verifyPin" class="space-y-4">
              <div>
                <label class="block font-label text-label-sm text-text-primary mb-1.5">
                  Email Engineer <span class="text-error">*</span>
                </label>
                <div class="relative">
                  <Mail class="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="email"
                    type="email"
                    required
                    placeholder="arif.rahman@sims.id"
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-surface-subtle/40 text-body-md text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </div>

              <div>
                <label class="block font-label text-label-sm text-text-primary mb-1.5">
                  PIN Keamanan (6 Digit) <span class="text-error">*</span>
                </label>
                <div class="relative">
                  <KeyRound class="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    v-model="pin"
                    type="password"
                    inputmode="numeric"
                    maxlength="6"
                    required
                    placeholder="••••••"
                    class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-surface-subtle/40 font-mono text-body-md tracking-widest text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </div>

              <div class="p-3.5 rounded-xl bg-primary-soft border border-primary/15 flex items-start gap-2.5">
                <ShieldCheck class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p class="font-body text-body-sm text-on-primary-soft leading-relaxed">
                  Verifikasi menggunakan PIN keamanan 6 digit yang terdaftar pada menu Profil Saya di Super Service.
                </p>
              </div>

              <button
                type="submit"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer"
              >
                <ArrowRight class="w-4 h-4" />
                Verifikasi &amp; Lanjutkan
              </button>
            </form>

            <!-- Step 2: Set New Password -->
            <form v-else @submit.prevent="saveNewPassword" class="space-y-4">
              <div>
                <label class="block font-label text-label-sm text-text-primary mb-1.5">
                  Kata Sandi Baru <span class="text-error">*</span>
                </label>
                <input
                  v-model="newPassword"
                  type="password"
                  required
                  minlength="8"
                  placeholder="Minimal 8 karakter"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface-subtle/40 text-body-md text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                />
              </div>

              <div>
                <label class="block font-label text-label-sm text-text-primary mb-1.5">
                  Konfirmasi Kata Sandi Baru <span class="text-error">*</span>
                </label>
                <input
                  v-model="confirmPassword"
                  type="password"
                  required
                  placeholder="Ulangi kata sandi baru"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-border bg-surface-subtle/40 text-body-md text-text-primary focus:bg-surface focus:border-primary focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                class="w-full px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer"
              >
                Simpan Kata Sandi Baru
              </button>
            </form>

            <div class="pt-4 border-t border-border flex items-center justify-between text-body-sm">
              <span class="text-text-secondary">Ingat kata sandi Anda?</span>
              <router-link to="/super-service/login" class="font-label text-primary hover:underline">
                Masuk Akun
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
import { useServisStore } from '../../stores/servis'
import {
  Terminal,
  Shield,
  Building2,
  FilePlus2,
  SlidersHorizontal,
  Lock,
  ArrowLeft,
  Mail,
  KeyRound,
  ShieldCheck,
  ArrowRight,
} from 'lucide-vue-next'

const servisStore = useServisStore()

const email = ref('arif.rahman@sims.id')
const pin = ref('')
const pinVerified = ref(false)
const newPassword = ref('')
const confirmPassword = ref('')
const successReset = ref(false)
const errorMessage = ref('')

function verifyPin() {
  errorMessage.value = ''
  const cleanPin = pin.value.replace(/\D/g, '')
  if (cleanPin.length !== 6) {
    errorMessage.value = 'PIN keamanan harus terdiri dari 6 digit angka.'
    return
  }
  if (servisStore.engineerProfile.pinSet && cleanPin !== servisStore.engineerProfile.pin) {
    errorMessage.value = 'PIN keamanan tidak cocok dengan PIN yang terdaftar.'
    return
  }
  pinVerified.value = true
}

function saveNewPassword() {
  errorMessage.value = ''
  if (newPassword.value.length < 8) {
    errorMessage.value = 'Kata sandi baru minimal 8 karakter.'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Konfirmasi kata sandi tidak cocok.'
    return
  }
  successReset.value = true
}
</script>
