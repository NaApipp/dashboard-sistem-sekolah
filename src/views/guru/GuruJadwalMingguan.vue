<template>
  <div class="flex flex-col gap-gutter-lg">
    <!-- Action Header -->
<div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Jadwal Mengajar Mingguan</h1>
        <p class="font-body text-body-sm text-text-secondary">
          {{ auth?.displayName || 'Guru' }} • {{ academicSubtitle }}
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
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getSchedules } from '../../services/api/schedule'

const auth = useAuthStore()
const route = useRoute()
const loading = ref(true)
const error = ref('')
const rawSchedules = ref([])
const selectedSemester = ref('')

const academicSubtitle = computed(() => {
  const sem = selectedSemester.value ? `Semester ${selectedSemester.value}` : 'Semester Aktif'
  return auth?.schoolName ? `${auth.schoolName} • ${sem}` : sem
})

const scheduleDays = computed(() => {
  const dayNames = [
    { key: 'senin', label: 'Senin' },
    { key: 'selasa', label: 'Selasa' },
    { key: 'rabu', label: 'Rabu' },
    { key: 'kamis', label: 'Kamis' },
    { key: 'jumat', label: 'Jumat' }
  ]
  const todayName = new Date().toLocaleDateString('id-ID', { weekday: 'long' }).toLowerCase()

  return dayNames.map(d => {
    const slots = rawSchedules.value.filter(s => {
      const dayStr = (s.day || s.hari || '').toLowerCase()
      return dayStr.includes(d.key)
    })
    return {
      key: d.key,
      label: d.label,
      isToday: todayName.includes(d.key),
      slots
    }
  })
})

function slotCardClass(state) {
  if (state === 'active') return 'bg-primary-soft/30 border-primary/50'
  if (state === 'completed') return 'bg-surface-subtle border-border opacity-75'
  return 'bg-surface border-border'
}

function slotMetaClass(state) {
  if (state === 'active') return 'text-primary font-semibold'
  return 'text-text-secondary'
}

async function fetchSchedules() {
  loading.value = true
  error.value = ''
  try {
    const params = {}
    if (selectedSemester.value) params.semester = selectedSemester.value
    const res = await getSchedules(params)
    rawSchedules.value = res.data || res.items || res || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat jadwal dari API /schedules.'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await fetchSchedules()
})
</script>