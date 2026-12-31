<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="font-display text-headline-md text-text-primary">Profil Saya</h1>
      <p class="font-body text-body-md text-text-secondary mt-1">
        Kelola profil engineer internal, kontak resmi, dan PIN keamanan 6 digit.
      </p>
    </div>

    <!-- Top Engineer Profile Banner -->
    <div class="bg-surface rounded-xl border border-border p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex items-center gap-4 min-w-0">
        <div class="relative shrink-0">
          <div class="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-display text-title-lg font-bold overflow-hidden">
            <img
              v-if="profile.photoUrl"
              :src="profile.photoUrl"
              alt="Foto profil"
              class="w-full h-full object-cover"
            />
            <span v-else>{{ profile.initials }}</span>
          </div>
          <label
            title="Ganti foto profil"
            class="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-surface border border-border shadow-sm flex items-center justify-center cursor-pointer hover:bg-surface-subtle"
          >
            <Camera class="w-3.5 h-3.5 text-primary" />
            <input type="file" accept="image/*" class="hidden" @change="handlePhotoUpload" />
          </label>
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="font-display text-headline-md text-text-primary">{{ profile.name }}</h2>
            <span class="px-2.5 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-[11px]">
              Status : {{ profile.status }}
            </span>
          </div>
          <p class="font-body text-body-sm text-text-secondary mt-1">
            ID {{ profile.engineerId }} • {{ profile.role }} • {{ profile.title }}
          </p>
          <p class="font-label text-label-sm text-primary mt-0.5">
            SIMS Super Service Console • Tim Teknis Internal
          </p>
        </div>
      </div>

      <label class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer shrink-0 self-start sm:self-center">
        <Upload class="w-4 h-4 text-primary" />
        Upload Foto Profil
        <input type="file" accept="image/*" class="hidden" @change="handlePhotoUpload" />
      </label>
    </div>

    <!-- 2-Column Content -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left: Profil & Kontak Engineer -->
      <div class="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-sm space-y-5">
        <div class="flex items-center justify-between gap-3">
          <h3 class="font-display text-title-md text-text-primary">Profil &amp; Kontak Engineer</h3>
          <span class="px-2.5 py-1 rounded-full bg-surface-subtle text-text-secondary font-label text-[11px]">
            Akun Internal
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6 pt-1">
          <div>
            <div class="font-body text-body-sm text-text-secondary">Nama Lengkap</div>
            <div class="font-label text-label-md text-text-primary mt-1">{{ profile.name }}</div>
          </div>
          <div>
            <div class="font-body text-body-sm text-text-secondary">ID Engineer</div>
            <div class="font-mono text-label-md text-text-primary mt-1">{{ profile.engineerId }}</div>
          </div>

          <div>
            <div class="font-body text-body-sm text-text-secondary">Peran Utama</div>
            <div class="font-label text-label-md text-text-primary mt-1">{{ profile.role }}</div>
          </div>
          <div>
            <div class="font-body text-body-sm text-text-secondary">Lingkungan Akses</div>
            <div class="font-label text-label-md text-text-primary mt-1">{{ profile.environment }}</div>
          </div>

          <div>
            <div class="font-body text-body-sm text-text-secondary">Email Resmi</div>
            <div class="font-mono text-label-md text-text-primary mt-1 break-all">{{ profile.email }}</div>
          </div>
          <div>
            <div class="font-body text-body-sm text-text-secondary">Nomor Telepon / WhatsApp</div>
            <div class="font-mono text-label-md text-text-primary mt-1">{{ profile.phone }}</div>
          </div>

          <div>
            <div class="font-body text-body-sm text-text-secondary">Wilayah Operasi</div>
            <div class="font-label text-label-md text-text-primary mt-1">{{ profile.region }}</div>
          </div>
          <div>
            <div class="font-body text-body-sm text-text-secondary">Level Otoritas</div>
            <div class="font-label text-label-md text-text-primary mt-1">{{ profile.authority }}</div>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-surface-subtle/70 border border-border text-body-sm text-text-secondary leading-relaxed">
          Perubahan peran otoritas dan email resmi tim teknis internal dicatat otomatis pada Log Audit Sistem dan memerlukan persetujuan Lead Security.
        </div>

        <!-- Ubah Password Super Service API -->
        <form @submit.prevent="handleChangePassword" class="pt-4 border-t border-border space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="font-display text-title-md text-text-primary">Ubah Kata Sandi Konsol</h4>
            <span class="font-mono text-mono-sm text-text-secondary">POST /auth/change-password</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="sm:col-span-2">
              <label class="block font-label text-label-sm text-text-primary mb-1">Kata Sandi Lama</label>
              <input
                v-model="oldPassword"
                type="password"
                required
                placeholder="Masukkan kata sandi saat ini"
                class="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-primary mb-1">Kata Sandi Baru</label>
              <input
                v-model="newPassword"
                type="password"
                required
                minlength="6"
                maxlength="100"
                placeholder="6 - 100 karakter"
                class="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-primary mb-1">Konfirmasi Kata Sandi Baru</label>
              <input
                v-model="confirmNewPassword"
                type="password"
                required
                placeholder="Ulangi kata sandi baru"
                class="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-body-sm text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
          </div>

          <div v-if="pwError" class="text-body-sm font-medium text-error">{{ pwError }}</div>
          <div v-if="pwSuccess" class="text-body-sm font-medium text-success">{{ pwSuccess }}</div>

          <button
            type="submit"
            :disabled="pwLoading"
            class="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/90 text-on-secondary font-label text-label-sm transition-colors cursor-pointer disabled:opacity-60"
          >
            {{ pwLoading ? 'Menyimpan...' : 'Perbarui Kata Sandi' }}
          </button>
        </form>
      </div>

      <!-- Right: Access Card & 6-Digit PIN -->
      <div class="lg:col-span-5 space-y-5">
        <!-- Dark Service Access Card -->
        <div class="rounded-2xl bg-secondary text-on-secondary p-6 shadow-md space-y-5 border border-border/15">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-widest text-accent font-semibold">
              KARTU AKSES SERVICE
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-surface/10 text-accent font-label text-[11px] border border-accent/20">
              Service Mode
            </span>
          </div>

          <div>
            <div class="font-display text-headline-md text-on-secondary">{{ profile.name }}</div>
            <div class="font-mono text-mono-sm text-border-strong mt-1">
              ID: {{ profile.engineerId }} • {{ profile.role }}
            </div>
          </div>

          <div class="pt-4 border-t border-surface/10 flex items-center justify-between text-body-sm">
            <span class="text-border-strong">Otoritas: Full Provisioning</span>
            <span class="font-label text-accent">2FA Aktif</span>
          </div>
        </div>

        <!-- 6-Digit Security PIN Card -->
        <div class="bg-surface rounded-xl border border-border p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <Shield class="w-4 h-4 text-primary" />
              <h3 class="font-display text-title-md text-text-primary">PIN Keamanan 6 Digit</h3>
            </div>
            <span
              class="px-2.5 py-0.5 rounded-full font-label text-[11px]"
              :class="profile.pinSet ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
            >
              {{ profile.pinSet ? 'PIN Aktif' : 'PIN Belum Diatur' }}
            </span>
          </div>

          <p class="font-body text-body-sm text-text-secondary leading-relaxed">
            Masukkan PIN keamanan 6 digit untuk otorisasi pembuatan akun admin sekolah, perubahan paket, dan pencabutan sesi.
          </p>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="font-label text-label-sm text-text-primary">PIN Keamanan (6 Digit)</label>
              <button
                @click="showPin = !showPin"
                type="button"
                class="inline-flex items-center gap-1 font-label text-label-sm text-text-secondary hover:text-text-primary cursor-pointer"
              >
                <EyeOff v-if="showPin" class="w-3.5 h-3.5" />
                <Eye v-else class="w-3.5 h-3.5" />
                {{ showPin ? 'Sembunyikan' : 'Tampilkan' }}
              </button>
            </div>

            <div class="grid grid-cols-6 gap-2">
              <input
                v-for="(_, index) in 6"
                :key="index"
                ref="pinInputs"
                :value="pinDigits[index]"
                :type="showPin ? 'text' : 'password'"
                inputmode="numeric"
                maxlength="1"
                @input="onPinInput($event, index)"
                @keydown.backspace="onPinBackspace($event, index)"
                class="h-12 text-center font-mono text-title-md font-bold rounded-xl border border-border bg-surface text-text-primary focus:border-primary focus:ring-primary/20"
              />
            </div>
          </div>

          <div v-if="pinMessage" class="text-body-sm font-medium text-success">
            {{ pinMessage }}
          </div>
          <div v-if="pinError" class="text-body-sm font-medium text-error">
            {{ pinError }}
          </div>

          <button
            @click="savePin"
            type="button"
            class="w-full px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm transition-colors cursor-pointer"
          >
            Simpan PIN 6 Digit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useServisStore } from '../../stores/servis'
import { changeSuperServicePassword } from '../../services/api/superService'
import { Camera, Upload, Shield, Eye, EyeOff } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const servisStore = useServisStore()

onMounted(() => {
  authStore.fetchMe()
})

const profile = computed(() => {
  const base = servisStore.engineerProfile
  const apiUser = authStore.user
  if (!apiUser) return base
  const name = apiUser.fullName || apiUser.username || base.name
  const parts = name.split(' ').filter(Boolean)
  const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase()
  return {
    ...base,
    name,
    initials,
    engineerId: apiUser.id || apiUser._id || base.engineerId,
    email: apiUser.email || base.email,
    role: apiUser.role === 'super_service' ? 'Super Service' : base.role,
  }
})

const oldPassword = ref('')
const newPassword = ref('')
const confirmNewPassword = ref('')
const pwLoading = ref(false)
const pwError = ref('')
const pwSuccess = ref('')

async function handleChangePassword() {
  pwError.value = ''
  pwSuccess.value = ''
  if (newPassword.value.length < 6 || newPassword.value.length > 100) {
    pwError.value = 'Kata sandi baru harus 6 hingga 100 karakter.'
    return
  }
  if (newPassword.value !== confirmNewPassword.value) {
    pwError.value = 'Konfirmasi kata sandi baru tidak cocok.'
    return
  }

  pwLoading.value = true
  try {
    const res = await changeSuperServicePassword({
      oldPassword: oldPassword.value,
      newPassword: newPassword.value,
    })
    pwSuccess.value = res?.message || 'Password berhasil diubah, silakan login ulang.'
    setTimeout(async () => {
      await authStore.logout()
      router.push('/super-service/login')
    }, 1200)
  } catch (err) {
    pwError.value = err?.message || 'Gagal mengubah kata sandi.'
  } finally {
    pwLoading.value = false
  }
}

const pinDigits = ref(['', '', '', '', '', ''])
const pinInputs = ref([])
const showPin = ref(false)
const pinMessage = ref('')
const pinError = ref('')

function handlePhotoUpload(event) {
  const file = event.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    servisStore.engineerProfile.photoUrl = String(reader.result || '')
  }
  reader.readAsDataURL(file)
}

function onPinInput(event, index) {
  const val = event.target.value.replace(/\D/g, '').slice(-1)
  pinDigits.value[index] = val
  event.target.value = val
  pinError.value = ''
  pinMessage.value = ''
  if (val && index < 5) {
    pinInputs.value[index + 1]?.focus()
  }
}

function onPinBackspace(event, index) {
  if (!pinDigits.value[index] && index > 0) {
    pinInputs.value[index - 1]?.focus()
  }
}

function savePin() {
  const pin = pinDigits.value.join('')
  if (pin.length !== 6) {
    pinError.value = 'Harap lengkapi seluruh 6 digit PIN keamanan.'
    return
  }
  servisStore.setSecurityPin(pin)
  pinError.value = ''
  pinMessage.value = 'PIN keamanan 6 digit berhasil disimpan.'
}
</script>
