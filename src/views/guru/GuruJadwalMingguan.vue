<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Jadwal Mengajar Mingguan</h1>
        <p class="font-body text-body-sm text-text-secondary">
          {{ auth.displayName }} • {{ academicSubtitle }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2.5">
        <select
          v-model="selectedSemester"
          @change="fetchSchedules"
          aria-label="Filter Semester"
          class="rounded-md border border-border bg-surface px-3 py-1.5 font-label text-label-sm text-text-primary"
        >
          <option value="">Semua Semester</option>
          <option value="ganjil">Ganjil</option>
          <option value="genap">Genap</option>
        </select>
        <span class="px-3 py-1.5 rounded-lg bg-primary-soft text-on-primary-soft font-label text-label-sm">
          {{ rawSchedules.length }} Sesi / Minggu
        </span>
        <router-link
          :to="tenantPath('/guru/absensi')"
          class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm shadow-sm"
        >
          Buka Absensi
        </router-link>
      </div>
    </div>

    <div v-if="loading" class="p-12 text-center text-body-sm text-text-secondary bg-surface rounded-xl border border-border">
      Memuat jadwal mengajar...
    </div>

    <div v-else-if="error" class="p-6 bg-surface rounded-xl border border-error/30 flex flex-wrap items-center justify-between gap-3">
      <p class="text-body-sm text-error">{{ error }}</p>
      <button type="button" @click="fetchSchedules" class="px-4 py-1.5 rounded-lg bg-primary text-on-primary text-label-sm cursor-pointer">
        Coba Lagi
      </button>
    </div>

    <!-- Weekly Grid -->
    <section v-else aria-label="Jadwal Mingguan" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <div
        v-for="day in scheduleDays"
        :key="day.key"
        class="bg-surface rounded-xl p-4 shadow-sm flex flex-col gap-3"
        :class="day.isToday ? 'border-2 border-primary' : 'border border-border'"
      >
        <div class="flex items-center justify-between pb-2 border-b border-border">
          <h2 class="font-headline text-title-md" :class="day.isToday ? 'text-primary' : 'text-text-primary'">
            {{ day.label }}{{ day.isToday ? ' (Hari Ini)' : '' }}
          </h2>
          <span class="font-mono text-mono-sm" :class="day.isToday ? 'text-primary font-semibold' : 'text-on-surface-subtle'">
            {{ day.slots.length }} Sesi
          </span>
        </div>

        <article
          v-for="slot in day.slots"
          :key="slot.id"
          class="p-3 rounded-lg border flex flex-col gap-1.5"
          :class="slotCardClass(slot.state)"
        >
          <span class="font-mono text-mono-sm" :class="slotMetaClass(slot.state)">
            {{ slot.startTime }} – {{ slot.endTime }}{{ slot.stateLabel ? ` • ${slot.stateLabel}` : '' }}
          </span>
          <p class="font-label text-label-md text-text-primary">{{ slot.class?.name || '-' }}</p>
          <p class="font-body text-label-sm" :class="slotMetaClass(slot.state)">
            {{ slot.subject?.name || '-' }}
          </p>
          <router-link
            v-if="slot.state === 'active'"
            :to="tenantPath('/guru/jurnal')"
            class="mt-1 text-center py-1.5 rounded-md bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm"
          >
            Isi Jurnal
          </router-link>
        </article>

        <div v-if="day.slots.length === 0" class="py-6 text-center text-body-sm text-text-muted">
          Tidak ada jadwal
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, inject, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getTeacherSchedules } from '../../services/api/guru'

const auth = useAuthStore()
const ctx = inject('guruContext')

const rawSchedules = ref([])
const loading = ref(true)
const error = ref('')
const selectedSemester = ref('')

const dayKeys = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const now = new Date()
const todayKey = dayKeys[now.getDay()]

const academicSubtitle = computed(() => {
  const ay = ctx.activeAcademicYear.value
  if (!ay?.year) return 'Jadwal mengajar semester aktif'
  return `TA ${ay.year} • Semester ${selectedSemester.value || ay.activeSemester || '-'}`
})

function timeToMinutes(t) {
  if (!t) return -1
  const [h, m] = String(t).split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return -1
  return h * 60 + m
}

const scheduleDays = computed(() => {
  const base = [
    { key: 'senin', label: 'Senin' },
    { key: 'selasa', label: 'Selasa' },
    { key: 'rabu', label: 'Rabu' },
    { key: 'kamis', label: 'Kamis' },
    { key: 'jumat', label: 'Jumat' },
  ]
  if (rawSchedules.value.some((s) => String(s.day || '').toLowerCase() === 'sabtu')) {
    base.push({ key: 'sabtu', label: 'Sabtu' })
  }
  const cur = now.getHours() * 60 + now.getMinutes()

  return base.map((d) => {
    const isToday = d.key === todayKey
    const slots = rawSchedules.value
      .filter((s) => String(s.day || '').toLowerCase() === d.key)
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
      .map((s) => {
        let state = 'normal'
        let stateLabel = ''
        if (isToday) {
          const start = timeToMinutes(s.startTime)
          const end = timeToMinutes(s.endTime)
          if (end !== -1 && cur > end) {
            state = 'done'
            stateLabel = 'Selesai'
          } else if (start !== -1 && end !== -1 && cur >= start && cur <= end) {
            state = 'active'
            stateLabel = 'Aktif'
          }
        }
        return { ...s, state, stateLabel }
      })
    return { ...d, isToday, slots }
  })
})

function slotCardClass(state) {
  if (state === 'done') return 'bg-success-soft border-emerald-200'
  if (state === 'active') return 'bg-primary-soft border-primary'
  return 'bg-surface-subtle border-border'
}

function slotMetaClass(state) {
  if (state === 'done') return 'text-on-success-soft'
  if (state === 'active') return 'text-on-primary-soft'
  return 'text-on-surface-subtle'
}

async function fetchSchedules() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (selectedSemester.value) params.semester = selectedSemester.value
    const res = await getTeacherSchedules(params)
    rawSchedules.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal mengajar.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchSchedules)
</script>
