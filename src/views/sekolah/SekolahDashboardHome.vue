<template>
  <div class="flex flex-col gap-6">
    <div v-if="!auth.hasSecurityPin" class="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="text-2xl">⚠️</span>
        <div>
          <p class="font-label text-label-md text-amber-900">Security PIN Belum Diatur</p>
          <p class="text-body-sm text-amber-700">Demi keamanan akun dan pemulihan sandi, silakan atur Security PIN di menu Profil Anda.</p>
        </div>
      </div>
      <router-link :to="tenantPath('/sekolah/profil')" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-label text-label-sm shadow-sm hover:bg-amber-700">Atur PIN Sekarang</router-link>
    </div>

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <h1 class="font-headline text-headline-md text-text-primary">Dashboard Terpadu Admin Sekolah / TU</h1>
        <p class="font-body text-body-md text-text-secondary">Pusat kendali data induk, operasional tata usaha, pembelajaran, dan komunikasi sekolah.</p>
      </div>
    </div>

    <!-- State: Loading -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div v-for="i in 4" :key="i" class="bg-surface border border-border rounded-xl p-6 h-32 animate-pulse flex flex-col justify-between">
        <div class="w-24 h-3 bg-surface-subtle rounded"></div>
        <div class="w-16 h-7 bg-surface-subtle rounded"></div>
        <div class="w-32 h-3 bg-surface-subtle rounded"></div>
      </div>
    </div>

    <!-- State: Error -->
    <div v-else-if="error" class="bg-surface border border-error/30 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-error/10 text-error flex items-center justify-center shrink-0">⚠️</div>
        <div class="flex flex-col gap-1">
          <h2 class="font-headline text-title-md text-text-primary">Gagal Memuat Ringkasan Operasional</h2>
          <p class="font-body text-body-sm text-text-secondary">{{ error }}</p>
        </div>
      </div>
      <button @click="loadData" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer shrink-0">Muat Ulang Data</button>
    </div>

    <!-- State: Normal -->
    <div v-else class="flex flex-col gap-6">
      <!-- 4 KPI Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        <article class="h-full bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Total Siswa Aktif</span>
            <span class="w-9 h-9 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center font-bold">👥</span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ totalStudents }}</span>
            <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">{{ totalClasses }} Rombel</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Terdaftar di sistem</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Guru & Tenaga TU</span>
            <span class="w-9 h-9 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center font-bold">🎓</span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ totalTeachers }}</span>
            <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Aktif</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Pengajar & Staf</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Kehadiran Hari Ini</span>
            <span class="w-9 h-9 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center font-bold">📅</span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ attendanceSummary }}</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Status kehadiran siswa</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Pengumuman Terpusat</span>
            <span class="w-9 h-9 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center font-bold">📢</span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ totalAnnouncements }}</span>
            <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Publik / Internal</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Total pengumuman aktif</span>
        </article>
      </section>

      <!-- Operational Queue + Quick Access -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <!-- Antrean Tugas Operasional -->
        <section class="lg:col-span-2 bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Antrean Tugas Operasional & Administrasi</h2>
              <p class="font-body text-body-sm text-text-secondary">Prioritas pekerjaan tata usaha dan administrasi akademik hari ini.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Aktif</span>
          </div>

          <div class="divide-y divide-border">
            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0">📌</span>
                <div>
                  <p class="font-label text-label-md text-text-primary">Verifikasi Data Siswa & Rombel</p>
                  <p class="font-body text-body-sm text-text-secondary">Pastikan seluruh siswa terdaftar dalam rombongan belajar semester ini.</p>
                </div>
              </div>
              <router-link :to="tenantPath('/sekolah/siswa')" class="px-3 py-1.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0 text-center">Buka Siswa</router-link>
            </div>
          </div>
        </section>

        <!-- Pengumuman Terbaru -->
        <section class="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terbaru</h2>
            <router-link :to="tenantPath('/sekolah/pengumuman')" class="font-label text-label-sm text-primary hover:underline">Kelola Semua</router-link>
          </div>
          <div class="flex flex-col gap-3">
            <div v-if="announcements.length === 0" class="text-body-sm text-text-secondary py-4 text-center">Belum ada pengumuman.</div>
            <article v-for="item in announcements" :key="item.id" class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">{{ item.status || 'Terbit' }}</span>
                <span class="font-mono text-mono-sm text-text-secondary">{{ item.date || item.createdAt || '-' }}</span>
              </div>
              <p class="font-label text-label-md text-text-primary">{{ item.title || item.subject || '-' }}</p>
              <p class="font-body text-body-sm text-text-secondary line-clamp-2">{{ item.content || item.body || '-' }}</p>
            </article>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getSiswaList } from '../../services/api/siswa'
import { getGuruList } from '../../services/api/guru'
import { getKelasList } from '../../services/api/kelas'
import { http, buildQuery } from '../../services/http'

const route = useRoute()
const auth = useAuthStore()

const loading = ref(true)
const error = ref('')
const totalStudents = ref('-')
const totalTeachers = ref('-')
const totalClasses = ref('-')
const totalAnnouncements = ref('-')
const attendanceSummary = ref('Belum ada data')
const announcements = ref([])

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const todayStr = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
    const [sRes, gRes, kRes, aRes, attRes, attHadirRes] = await Promise.allSettled([
      getSiswaList({ limit: 1 }),
      getGuruList({ limit: 1 }),
      getKelasList({ limit: 1 }),
      http(`/announcements${buildQuery({ limit: 5 })}`),
      http(`/attendances${buildQuery({ date: todayStr, limit: 1 })}`),
      http(`/attendances${buildQuery({ date: todayStr, status: 'hadir', limit: 1 })}`)
    ])

    if (sRes.status === 'fulfilled') {
      const val = sRes.value
      totalStudents.value = val.meta?.total ?? val.total ?? (Array.isArray(val.data) ? val.data.length : '-')
    }
    if (gRes.status === 'fulfilled') {
      const val = gRes.value
      totalTeachers.value = val.meta?.total ?? val.total ?? (Array.isArray(val.data) ? val.data.length : '-')
    }
    if (kRes.status === 'fulfilled') {
      const val = kRes.value
      totalClasses.value = val.meta?.total ?? val.total ?? (Array.isArray(val.data) ? val.data.length : '-')
    }
    if (aRes.status === 'fulfilled') {
      const val = aRes.value
      const items = val.data || val.items || (Array.isArray(val) ? val : [])
      announcements.value = items.slice(0, 5)
      totalAnnouncements.value = val.meta?.total ?? items.length ?? '-'
    }
    if (attRes.status === 'fulfilled') {
      const val = attRes.value
      const totalAtt = val.meta?.total ?? 0
      if (totalAtt > 0 && attHadirRes.status === 'fulfilled') {
        const hadirVal = attHadirRes.value
        const hadirCount = hadirVal.meta?.total ?? 0
        const pct = Math.round((hadirCount / totalAtt) * 100)
        attendanceSummary.value = `${pct}%`
      } else {
        attendanceSummary.value = 'Belum ada data'
      }
    } else {
      attendanceSummary.value = 'Belum ada data'
    }
  } catch (err) {
    error.value = err.message || 'Gagal memuat data dasbor.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>
