<template>
  <div class="flex flex-col gap-6 max-w-5xl mx-auto w-full">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Pengaturan Sekolah &amp; Kop Surat</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola identitas, visi/misi, kop surat, serta logo sekolah dan pemda.
        </p>
      </div>
      <button
        type="button"
        :disabled="saving"
        @click="saveProfile"
        class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
      >
        {{ saving ? 'Menyimpan...' : 'Simpan Profil' }}
      </button>
    </div>

    <div
      v-if="feedback"
      role="status"
      class="px-4 py-3 rounded-xl border border-border bg-surface-subtle text-text-primary text-body-sm"
    >
      {{ feedback }}
    </div>

    <form @submit.prevent="saveProfile" class="bg-surface border border-border rounded-xl p-6 flex flex-col gap-4 shadow-sm">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block font-label text-label-sm text-text-secondary mb-1">Kop Baris 1 (Pemda / Yayasan)</label>
          <input v-model.trim="form.kopBaris1" type="text" class="w-full rounded-md border-border text-body-sm">
        </div>
        <div>
          <label class="block font-label text-label-sm text-text-secondary mb-1">Kop Baris 2 (Dinas / Bidang)</label>
          <input v-model.trim="form.kopBaris2" type="text" class="w-full rounded-md border-border text-body-sm">
        </div>
      </div>

      <div>
        <label class="block font-label text-label-sm text-text-secondary mb-1">Alamat Lengkap</label>
        <input v-model.trim="form.alamatLengkap" type="text" class="w-full rounded-md border-border text-body-sm">
      </div>

      <div>
        <label class="block font-label text-label-sm text-text-secondary mb-1">Telepon &amp; Email Kop</label>
        <input v-model.trim="form.teleponEmailKop" type="text" class="w-full rounded-md border-border text-body-sm">
      </div>

      <div>
        <label class="block font-label text-label-sm text-text-secondary mb-1">Visi</label>
        <textarea v-model.trim="form.visi" rows="2" class="w-full rounded-md border-border text-body-sm" />
      </div>

      <div>
        <label class="block font-label text-label-sm text-text-secondary mb-1">Misi (1 baris = 1 poin)</label>
        <textarea v-model="misiText" rows="4" class="w-full rounded-md border-border text-body-sm" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-border">
        <label class="flex flex-col gap-1.5 text-body-sm">
          <span class="font-label text-label-sm text-text-secondary">Foto Profil</span>
          <input type="file" accept=".jpg,.jpeg,.png,.webp" @change="onUploadImage($event, 'foto')">
          <img v-if="form.fotoProfile" :src="form.fotoProfile" alt="Foto Profil" class="h-20 object-contain border border-border rounded p-1 bg-white">
        </label>

        <label class="flex flex-col gap-1.5 text-body-sm">
          <span class="font-label text-label-sm text-text-secondary">Logo Sekolah</span>
          <input type="file" accept=".jpg,.jpeg,.png,.webp" @change="onUploadImage($event, 'logo')">
          <img v-if="form.logo_sekolah" :src="form.logo_sekolah" alt="Logo Sekolah" class="h-20 object-contain border border-border rounded p-1 bg-white">
        </label>

        <label class="flex flex-col gap-1.5 text-body-sm">
          <span class="font-label text-label-sm text-text-secondary">Logo Pemda</span>
          <input type="file" accept=".jpg,.jpeg,.png,.webp" @change="onUploadImage($event, 'logo-pemda')">
          <img v-if="form.logoPemda" :src="form.logoPemda" alt="Logo Pemda" class="h-20 object-contain border border-border rounded p-1 bg-white">
        </label>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { http } from '../../services/http'
import { updateFavicon } from '../../services/api/schoolProfile'

const route = useRoute()
const slug = () => String(route.params?.schoolSlug || '').trim()

const saving = ref(false)
const feedback = ref('')
const misiText = ref('')

const form = ref({
  schoolName: '',
  kopBaris1: '',
  kopBaris2: '',
  alamatLengkap: '',
  teleponEmailKop: '',
  visi: '',
  fotoProfile: '',
  logo_sekolah: '',
  logoPemda: '',
})

const persistCache = (payload) => {
  const s = slug()
  if (!s) return
  try {
    const serialized = JSON.stringify(payload)
    localStorage.setItem(`sims_school_profile_${s}`, serialized)
    localStorage.setItem('sims_school_profile', serialized)
  } catch {}
}

const loadProfile = async () => {
  try {
    const res = await http('/school-profile')
    const data = res?.data || res || {}
    form.value = {
      schoolName: data.schoolName || data.name || '',
      kopBaris1: data.kopBaris1 || '',
      kopBaris2: data.kopBaris2 || '',
      alamatLengkap: data.alamatLengkap || '',
      teleponEmailKop: data.teleponEmailKop || '',
      visi: data.visi || '',
      fotoProfile: data.fotoProfile || '',
      logo_sekolah: data.logo_sekolah || '',
      logoPemda: data.logoPemda || '',
    }
    misiText.value = Array.isArray(data.misi) ? data.misi.join('\n') : (data.misi || '')
    persistCache(form.value)
  } catch (err) {
    feedback.value = err?.message || 'Gagal memuat profil sekolah.'
  }
}

const saveProfile = async () => {
  saving.value = true
  feedback.value = ''
  try {
    const misi = misiText.value
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    const res = await http('/school-profile', {
      method: 'PUT',
      body: JSON.stringify({
        kopBaris1: form.value.kopBaris1,
        kopBaris2: form.value.kopBaris2,
        alamatLengkap: form.value.alamatLengkap,
        teleponEmailKop: form.value.teleponEmailKop,
        visi: form.value.visi,
        misi,
      }),
    })
    const data = res?.data || res || {}
    form.value = { ...form.value, ...data }
    persistCache(form.value)
    if (form.value.logo_sekolah) {
      updateFavicon(form.value.logo_sekolah)
    }
    feedback.value = 'Profil sekolah berhasil disimpan.'
  } catch (err) {
    feedback.value = err?.message || 'Gagal menyimpan profil sekolah (cek hak akses super_service).'
  } finally {
    saving.value = false
  }
}

const onUploadImage = async (event, kind) => {
  const file = event.target?.files?.[0]
  if (!file) return

  const fieldMap = {
    foto: 'fotoProfile',
    logo: 'logo_sekolah',
    'logo-pemda': 'logoPemda',
  }
  const endpointMap = {
    foto: '/school-profile/foto',
    logo: '/school-profile/logo',
    'logo-pemda': '/school-profile/logo-pemda',
  }

  const body = new FormData()
  body.append(fieldMap[kind], file)

  saving.value = true
  feedback.value = ''
  try {
    const baseUrl = (
      import.meta.env.VITE_API_BASE_URL ||
      import.meta.env.VITE_API_URL ||
      'https://api-ternant-v2.vercel.app'
    ).replace(/\/+$/, '')
    const currentSlug = slug()
    const rawSession =
      sessionStorage.getItem(`sims_auth_${currentSlug}`) ||
      localStorage.getItem(`sims_auth_${currentSlug}`)
    const session = rawSession ? JSON.parse(rawSession) : null
    const token = session?.token || session?.accessToken || ''

    const res = await fetch(`${baseUrl}/api/v1/${encodeURIComponent(currentSlug)}${endpointMap[kind]}`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body,
    })
    const json = await res.json().catch(() => null)
    if (!res.ok) throw new Error(json?.error?.message || 'Upload gambar gagal.')

    const data = json?.data || {}
    form.value = { ...form.value, ...data }
    persistCache(form.value)
    if (data.logo_sekolah) {
      updateFavicon(data.logo_sekolah)
    }
    feedback.value = 'Gambar profil sekolah berhasil diunggah.'
  } catch (err) {
    feedback.value = err?.message || 'Gagal mengunggah gambar.'
  } finally {
    saving.value = false
    event.target.value = ''
  }
}

onMounted(loadProfile)
</script>