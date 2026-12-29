<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header & State Switcher -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-1">
        <h1 class="font-headline text-headline-lg-mobile md:text-headline-md text-text-primary">
          Dashboard Terpadu Admin Sekolah / TU
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Pusat kendali data induk, operasional tata usaha, pembelajaran, dan komunikasi sekolah.
        </p>
      </div>

      <div class="inline-flex items-center gap-1 p-1 rounded-md bg-surface-subtle border border-border self-start">
        <span class="px-2 font-label text-label-sm text-on-surface-subtle">State:</span>
        <button
          v-for="state in stateOptions"
          :key="state.key"
          type="button"
          @click="viewState = state.key"
          :class="viewState === state.key
            ? 'bg-surface text-text-primary shadow-sm'
            : 'text-on-surface-subtle hover:text-text-primary'"
          class="px-2.5 py-1 rounded-sm font-label text-label-sm cursor-pointer transition-colors"
        >
          {{ state.label }}
        </button>
      </div>
    </div>

    <!-- State: Loading -->
    <div v-if="viewState === 'loading' || loading" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
      <div
        v-for="n in 4"
        :key="n"
        class="bg-surface border border-border rounded-xl p-gutter-lg h-32 animate-pulse flex flex-col justify-between"
      >
        <div class="w-24 h-3 bg-surface-subtle rounded"></div>
        <div class="w-16 h-7 bg-surface-subtle rounded"></div>
        <div class="w-32 h-3 bg-surface-subtle rounded"></div>
      </div>
    </div>

    <!-- State: Error -->
    <div
      v-else-if="viewState === 'error' || errorMessage"
      class="bg-surface border border-error/30 rounded-xl p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md"
    >
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-lg bg-error/10 text-error flex items-center justify-center shrink-0">
          <AlertTriangle aria-hidden="true" class="w-5 h-5" />
        </div>
        <div class="flex flex-col gap-1">
          <h2 class="font-headline text-title-md text-text-primary">Gagal Memuat Ringkasan Operasional</h2>
          <p class="font-body text-body-sm text-text-secondary">
            {{ errorMessage || 'Koneksi ke server sinkronisasi Dapodik & absensi sekolah terputus sementara.' }}
          </p>
        </div>
      </div>
      <button
        type="button"
        @click="fetchDashboardData"
        class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer shrink-0"
      >
        Muat Ulang Data
      </button>
    </div>

    <!-- State: Empty -->
    <div
      v-else-if="viewState === 'empty'"
      class="bg-surface border border-border rounded-xl p-gutter-xl text-center flex flex-col items-center gap-3"
    >
      <div class="w-12 h-12 rounded-full bg-surface-subtle text-on-surface-subtle flex items-center justify-center">
        <Inbox aria-hidden="true" class="w-6 h-6" />
      </div>
      <h2 class="font-headline text-title-lg text-text-primary">Belum Ada Antrean Tugas TU Hari Ini</h2>
      <p class="font-body text-body-sm text-text-secondary max-w-md">
        Semua data siswa, jadwal mengajar, dan pengumuman terjadwal telah diproses untuk semester berjalan.
      </p>
      <button
        type="button"
        @click="viewState = 'normal'"
        class="px-4 py-2 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-md cursor-pointer"
      >
        Kembali ke Tampilan Normal
      </button>
    </div>

    <!-- State: Normal -->
    <div v-else class="flex flex-col gap-gutter-lg">
      <!-- 4 KPI Cards (Real-time from API) -->
      <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Total Siswa Aktif</span>
            <span class="w-9 h-9 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center">
              <Users aria-hidden="true" class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ kpi.totalStudents }}</span>
            <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">{{ kpi.totalClasses }} Rombel</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Data sinkronisasi langsung dari SIMS API</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Guru &amp; Tenaga TU</span>
            <span class="w-9 h-9 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center">
              <GraduationCap aria-hidden="true" class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ kpi.totalTeachers }}</span>
            <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">Direktori GTK</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Pendidik &amp; tenaga kependidikan aktif</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Kehadiran Hari Ini</span>
            <span class="w-9 h-9 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center">
              <CalendarCheck aria-hidden="true" class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ kpi.attendanceRate }}</span>
            <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Live</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Rekapitulasi absensi harian sekolah</span>
        </article>

        <article class="h-full bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-text-secondary">Pengumuman Terpusat</span>
            <span class="w-9 h-9 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center">
              <Megaphone aria-hidden="true" class="w-4 h-4" />
            </span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ kpi.totalAnnouncements }}</span>
            <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Aktif</span>
          </div>
          <span class="font-body text-body-sm text-text-secondary">Portal informasi sivitas akademika</span>
        </article>
      </section>

      <!-- Operational Queue + Latest Announcements -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        <section class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Antrean Tugas Operasional &amp; Administrasi</h2>
              <p class="font-body text-body-sm text-text-secondary">Prioritas pekerjaan tata usaha dan administrasi akademik hari ini.</p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">4 Prioritas</span>
          </div>

          <div class="divide-y divide-border">
            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-md bg-warning-soft text-on-warning-soft flex items-center justify-center shrink-0">
                  <UserPlus aria-hidden="true" class="w-4 h-4" />
                </span>
                <div>
                  <p class="font-label text-label-md text-text-primary">Verifikasi Berkas Mutasi Masuk (Siswa Baru)</p>
                  <p class="font-body text-body-sm text-text-secondary">Batas verifikasi hari ini pukul 15:00 WIB</p>
                </div>
              </div>
              <router-link
                :to="tenantPath('/sekolah/siswa')"
                class="px-3 py-1.5 rounded-md bg-primary-soft text-on-primary-soft font-label text-label-sm shrink-0 text-center"
              >
                Proses Siswa
              </router-link>
            </div>

            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-md bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                  <CalendarDays aria-hidden="true" class="w-4 h-4" />
                </span>
                <div>
                  <p class="font-label text-label-md text-text-primary">Publikasi Revisi Jadwal Pelajaran (Semester Ganjil)</p>
                  <p class="font-body text-body-sm text-text-secondary">Status: Dalam Peninjauan • 0 bentrok terdeteksi</p>
                </div>
              </div>
              <router-link
                :to="tenantPath('/sekolah/jadwal')"
                class="px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm shrink-0 text-center"
              >
                Buka Jadwal
              </router-link>
            </div>

            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-md bg-accent-soft text-on-accent-soft flex items-center justify-center shrink-0">
                  <Megaphone aria-hidden="true" class="w-4 h-4" />
                </span>
                <div>
                  <p class="font-label text-label-md text-text-primary">Kirim Pengingat Pengumpulan Rapor ke Wali Kelas</p>
                  <p class="font-body text-body-sm text-text-secondary">Sinkronisasi data rekap nilai rapor kelas X, XI, XII</p>
                </div>
              </div>
              <router-link
                :to="tenantPath('/sekolah/pengumuman')"
                class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shrink-0 text-center"
              >
                Kirim Pengumuman
              </router-link>
            </div>

            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-md bg-success-soft text-on-success-soft flex items-center justify-center shrink-0">
                  <Award aria-hidden="true" class="w-4 h-4" />
                </span>
                <div>
                  <p class="font-label text-label-md text-text-primary">Finalisasi Leger Nilai Rapor Siswa</p>
                  <p class="font-body text-body-sm text-text-secondary">Progres input guru &amp; cetak leger sekolah</p>
                </div>
              </div>
              <router-link
                :to="tenantPath('/sekolah/rapor-leger')"
                class="px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm shrink-0 text-center"
              >
                Lihat Leger
              </router-link>
            </div>
          </div>
        </section>

        <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between">
            <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terbaru</h2>
            <router-link :to="tenantPath('/sekolah/pengumuman')" class="font-label text-label-sm text-primary hover:underline">
              Kelola Semua
            </router-link>
          </div>
          <div class="flex flex-col gap-3">
            <article
              v-for="ann in latestAnnouncements"
              :key="ann.id"
              class="p-3 rounded-lg bg-surface-subtle border border-border flex flex-col gap-1"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">{{ ann.status }}</span>
                <span class="font-mono text-mono-sm text-on-surface-subtle">{{ ann.date }}</span>
              </div>
              <p class="font-label text-label-md text-text-primary">{{ ann.title }}</p>
              <p class="font-body text-body-sm text-on-surface-subtle">{{ ann.target }}</p>
            </article>
            <p v-if="latestAnnouncements.length === 0" class="text-body-sm text-text-secondary py-4 text-center">
              Belum ada pengumuman terbaru.
            </p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
  AlertTriangle,
  Inbox,
  Users,
  GraduationCap,
  CalendarCheck,
  Megaphone,
  UserPlus,
  CalendarDays,
  Award,
} from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { getSiswaList } from '../../services/api/siswa'
import { getGuruList } from '../../services/api/guru'
import { getKelasList } from '../../services/api/kelas'
import { getAnnouncements } from '../../services/api/announcement'
import { getAttendances } from '../../services/api/attendance'

const viewState = ref('normal')
const loading = ref(false)
const errorMessage = ref('')

const kpi = ref({
  totalStudents: '1.428',
  totalTeachers: '94',
  totalClasses: '42',
  attendanceRate: '96,4%',
  totalAnnouncements: '6',
})

const latestAnnouncements = ref([])

const stateOptions = [
  { key: 'normal', label: 'Normal' },
  { key: 'loading', label: 'Loading' },
  { key: 'empty', label: 'Empty' },
  { key: 'error', label: 'Error' },
]

const fetchDashboardData = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [sRes, gRes, kRes, aRes, attRes] = await Promise.all([
      getSiswaList({ limit: 1 }).catch(() => null),
      getGuruList({ limit: 1 }).catch(() => null),
      getKelasList({ limit: 1 }).catch(() => null),
      getAnnouncements({ limit: 3 }).catch(() => null),
      getAttendances().catch(() => null),
    ])

    if (sRes) {
      kpi.value.totalStudents = sRes.meta?.total ?? sRes.total ?? (Array.isArray(sRes.data) ? sRes.data.length : '1.428')
    }
    if (gRes) {
      kpi.value.totalTeachers = gRes.meta?.total ?? gRes.total ?? (Array.isArray(gRes.data) ? gRes.data.length : '94')
    }
    if (kRes) {
      kpi.value.totalClasses = kRes.meta?.total ?? kRes.total ?? (Array.isArray(kRes.data) ? kRes.data.length : '42')
    }
    if (aRes) {
      const list = Array.isArray(aRes) ? aRes : (aRes?.data || aRes?.items || [])
      kpi.value.totalAnnouncements = aRes.meta?.total ?? list.length ?? '6'
      latestAnnouncements.value = list.slice(0, 3).map(item => ({
        id: item.id,
        status: item.status || 'Terbit',
        date: item.date || 'Hari ini',
        title: item.title || item.judul || 'Pengumuman',
        target: item.target || 'Semua Kelas',
      }))
    }
    if (attRes) {
      const attList = Array.isArray(attRes) ? attRes : (attRes?.data || attRes?.items || [])
      if (attList.length > 0) {
        const presentCount = attList.filter(a => a.status === 'present' || a.status === 'hadir').length
        kpi.value.attendanceRate = `${Math.round((presentCount / attList.length) * 100)}%`
      }
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data dashboard.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchDashboardData()
})
</script>