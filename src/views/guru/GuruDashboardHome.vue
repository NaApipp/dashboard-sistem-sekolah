<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Security PIN Banner -->
    <div
      v-if="!auth.hasSecurityPin"
      class="p-4 bg-warning-soft/70 border border-warning/30 rounded-xl flex flex-wrap items-center justify-between gap-4"
    >
      <div class="flex items-center gap-3">
        <ShieldAlert class="w-5 h-5 text-warning shrink-0" />
        <div>
          <p class="font-label text-label-md text-on-warning-soft">Security PIN Belum Diatur</p>
          <p class="font-body text-body-sm text-on-warning-soft/90">
            Fitur Security PIN pada API saat ini khusus untuk akun Admin. Hubungi Admin Sekolah jika memerlukan reset kata sandi.
          </p>
        </div>
      </div>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
      <div v-for="i in 4" :key="i" class="bg-surface border border-border rounded-xl p-gutter-md h-28 animate-pulse"></div>
    </div>

    <template v-else>
      <!-- KPI Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <router-link
          :to="tenantPath('/guru/jadwal')"
          class="bg-primary-soft border border-border hover:border-primary/50 rounded-xl p-gutter-md flex flex-col gap-1 transition-colors"
        >
          <span class="font-label text-label-sm text-on-primary-soft">Jadwal Hari Ini</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ todaySchedules.length }} Sesi
          </span>
          <span class="font-body text-body-sm text-on-surface-subtle capitalize">
            Hari {{ todayKey }} • {{ totalSchedules }} sesi/minggu
          </span>
        </router-link>

        <router-link
          :to="tenantPath('/guru/nilai')"
          class="bg-warning-soft border border-border hover:border-warning/50 rounded-xl p-gutter-md flex flex-col gap-1 transition-colors"
        >
          <span class="font-label text-label-sm text-on-warning-soft">Kelas &amp; Mapel Diampu</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ ctx.classes.value.length }} Kelas
          </span>
          <span class="font-body text-body-sm text-on-surface-subtle">
            {{ ctx.subjects.value.length }} mata pelajaran aktif
          </span>
        </router-link>

        <router-link
          :to="tenantPath('/guru/pengumuman')"
          class="bg-surface border border-border hover:border-border-strong rounded-xl p-gutter-md shadow-sm flex flex-col gap-1 transition-colors"
        >
          <span class="font-label text-label-sm text-text-secondary">Pengumuman</span>
          <span class="font-headline text-headline-md text-text-primary tabular-nums">
            {{ unreadCount }} Belum Dibaca
          </span>
          <span class="font-body text-body-sm text-text-secondary">
            Total {{ ctx.announcements.value.length }} pengumuman
          </span>
        </router-link>

        <router-link
          :to="tenantPath('/guru/walikelas')"
          class="bg-success-soft border border-border hover:border-success/50 rounded-xl p-gutter-md flex flex-col gap-1 transition-colors"
        >
          <span class="font-label text-label-sm text-on-success-soft">Status Perwalian</span>
          <span class="font-headline text-headline-md text-text-primary truncate">
            {{ ctx.homeroomClass.value?.name || 'Bukan Wali' }}
          </span>
          <span class="font-body text-body-sm text-on-surface-subtle">
            {{ ctx.homeroomClass.value ? `${homeroomStudentCount} siswa terdaftar` : 'Akses guru mata pelajaran' }}
          </span>
        </router-link>
      </section>

      <!-- Main Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <!-- Jadwal Mengajar Hari Ini -->
        <section class="lg:col-span-7 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">Jadwal Mengajar Hari Ini</h2>
              <p class="font-body text-body-sm text-text-secondary">{{ todayLabel }}</p>
            </div>
            <router-link
              :to="tenantPath('/guru/jadwal')"
              class="font-label text-label-sm text-primary hover:underline shrink-0"
            >
              Jadwal Mingguan →
            </router-link>
          </div>

          <div v-if="todaySchedules.length > 0" class="flex flex-col gap-3">
            <article
              v-for="item in todaySchedules"
              :key="item.id"
              class="p-4 rounded-xl flex flex-col gap-3"
              :class="item.isOngoing ? 'bg-primary-soft/40 border-2 border-primary' : 'bg-surface-subtle border border-border'"
            >
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    class="px-2 py-0.5 rounded-full font-label text-label-sm"
                    :class="item.isDone ? 'bg-success-soft text-on-success-soft' : item.isOngoing ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface text-on-surface-subtle border border-border'"
                  >
                    {{ item.startTime }}–{{ item.endTime }}
                  </span>
                  <h3 class="font-headline text-title-md text-text-primary mt-1.5">
                    {{ item.class?.name || '-' }} — {{ item.subject?.name || '-' }}
                  </h3>
                  <p class="font-body text-body-sm text-text-secondary capitalize">
                    Semester {{ item.semester || '-' }}
                  </p>
                </div>
                <span class="px-2.5 py-1 rounded-full font-label text-label-sm shrink-0" :class="item.statusClass">
                  {{ item.statusLabel }}
                </span>
              </div>
              <div v-if="item.isOngoing" class="flex flex-wrap gap-2">
                <router-link
                  :to="tenantPath('/guru/absensi')"
                  class="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm shadow-sm"
                >
                  <CalendarCheck class="w-4 h-4" />
                  <span>Buka Absensi</span>
                </router-link>
                <router-link
                  :to="tenantPath('/guru/jurnal')"
                  class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface hover:bg-surface-subtle border border-border text-text-primary font-label text-label-sm"
                >
                  <NotebookPen class="w-4 h-4 text-primary" />
                  <span>Isi Jurnal</span>
                </router-link>
              </div>
            </article>
          </div>
          <div v-else class="py-10 text-center bg-surface-subtle rounded-lg border border-dashed border-border">
            <p class="font-body text-body-sm text-text-secondary">
              Tidak ada jadwal mengajar untuk hari {{ todayKey }}.
            </p>
            <router-link
              :to="tenantPath('/guru/jadwal')"
              class="inline-block mt-2 font-label text-label-sm text-primary hover:underline"
            >
              Lihat jadwal seluruh minggu →
            </router-link>
          </div>
        </section>

        <!-- Right Column -->
        <div class="lg:col-span-5 flex flex-col gap-gutter-lg">
          <!-- Pengumuman Terbaru -->
          <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terbaru</h2>
              <router-link
                :to="tenantPath('/guru/pengumuman')"
                class="font-label text-label-sm text-primary hover:underline shrink-0"
              >
                Lihat Semua
              </router-link>
            </div>
            <div v-if="ctx.announcements.value.length > 0" class="flex flex-col gap-2.5">
              <router-link
                v-for="ann in ctx.announcements.value.slice(0, 3)"
                :key="ann.id"
                :to="{ path: tenantPath('/guru/pengumuman'), query: { id: ann.id } }"
                class="p-3.5 rounded-lg bg-surface-subtle border border-border hover:border-primary/40 flex flex-col gap-1 transition-colors"
              >
                <span class="font-label text-label-sm text-primary">
                  {{ formatDate(ann.publishedAt || ann.createdAt) }}
                </span>
                <p class="font-label text-label-md text-text-primary">{{ ann.title }}</p>
                <p class="font-body text-body-sm text-on-surface-subtle line-clamp-2">{{ ann.content }}</p>
              </router-link>
            </div>
            <p v-else class="py-6 text-center text-body-sm text-text-secondary bg-surface-subtle rounded-lg border border-dashed border-border">
              Belum ada pengumuman.
            </p>
          </section>

          <!-- Akses Cepat Wali Kelas -->
          <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-headline text-title-lg text-text-primary">
                {{ ctx.homeroomClass.value?.name ? `Wali Kelas — ${ctx.homeroomClass.value.name}` : 'Menu Wali Kelas' }}
              </h2>
              <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
                {{ ctx.homeroomClass.value ? `${homeroomStudentCount} Siswa` : 'Tidak Aktif' }}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <router-link
                v-for="link in waliShortcuts"
                :key="link.to"
                :to="tenantPath(link.to)"
                class="p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary-soft/30 transition-colors flex flex-col gap-0.5"
              >
                <span class="font-label text-label-md text-text-primary">{{ link.label }}</span>
                <span class="font-body text-label-sm text-text-secondary">{{ link.meta }}</span>
              </router-link>
            </div>
          </section>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue'
import { ShieldAlert, CalendarCheck, NotebookPen } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getTeacherClassStudents } from '../../services/api/guru'

const auth = useAuthStore()
const ctx = inject('guruContext')

const homeroomStudentCount = ref(0)
const loading = computed(() => ctx.contextLoading.value)

const totalSchedules = computed(() => ctx.schedules.value.length)
const unreadCount = computed(() => ctx.announcements.value.filter((a) => ctx.isUnread(a.id)).length)

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const now = new Date()
const todayKey = dayKeys[now.getDay()]
const todayLabel = now.toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function timeToMinutes(t) {
  if (!t) return -1
  const [h, m] = String(t).split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

const todaySchedules = computed(() => {
  const cur = now.getHours() * 60 + now.getMinutes()
  return ctx.schedules.value
    .filter((s) => String(s.day || '').toLowerCase() === todayKey)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
    .map((s) => {
      const start = timeToMinutes(s.startTime)
      const end = timeToMinutes(s.endTime)
      const isOngoing = start !== -1 && end !== -1 && cur >= start && cur <= end
      const isDone = end !== -1 && cur > end
      return {
        ...s,
        isOngoing,
        isDone,
        statusLabel: isDone ? 'Selesai' : isOngoing ? 'Berlangsung' : 'Berikutnya',
        statusClass: isDone
          ? 'bg-success-soft text-on-success-soft'
          : isOngoing
            ? 'bg-warning-soft text-on-warning-soft'
            : 'bg-surface text-on-surface-subtle border border-border',
      }
    })
})

const waliShortcuts = [
  { label: 'Ringkasan Siswa', meta: 'Data siswa perwalian', to: '/guru/walikelas' },
  { label: 'Rekap Absensi', meta: 'Input presensi harian', to: '/guru/walikelas/absensi' },
  { label: 'Nilai & Leger', meta: 'Status setoran mapel', to: '/guru/walikelas/leger' },
  { label: 'E-Rapor Kelas', meta: 'Validasi & cetak rapor', to: '/guru/walikelas/e-rapor' },
]

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

watch(
  () => ctx.homeroomClass.value?.id,
  async (classId) => {
    if (!classId) {
      homeroomStudentCount.value = 0
      return
    }
    try {
      const res = await getTeacherClassStudents(classId)
      const list = Array.isArray(res) ? res : res?.data || []
      homeroomStudentCount.value = list.length
    } catch {
      homeroomStudentCount.value = 0
    }
  },
  { immediate: true }
)
</script>
