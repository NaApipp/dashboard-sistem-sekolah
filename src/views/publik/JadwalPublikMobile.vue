<template>
  <div class="min-h-screen flex flex-col max-w-md mx-auto bg-background text-text-primary font-body antialiased">
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-4 py-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
          <CalendarDays class="w-4 h-4" aria-hidden="true" />
        </div>
        <div class="min-w-0">
          <h1 class="font-headline text-title-md text-text-primary truncate">{{ schoolName }}</h1>
          <p class="font-body text-label-sm text-text-secondary truncate">
            /{{ schoolSlug }}/jadwal • TA 2026/2027
          </p>
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm shrink-0">
        Resmi
      </span>
    </header>

    <main class="flex-1 p-4 flex flex-col gap-4">
      <!-- Search & Class/Teacher Selector -->
      <div class="bg-surface border border-border rounded-xl p-3 shadow-sm flex flex-col gap-2.5">
        <div class="relative">
          <Search
            class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            v-model.trim="searchQuery"
            type="text"
            placeholder="Cari kode guru (GR001) atau nama..."
            class="w-full pl-9 rounded-md border-border text-body-sm"
          >
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select v-model="selectedClass" aria-label="Pilih Kelas" class="rounded-md border-border text-label-sm">
            <option value="XI IPA 2">XI IPA 2</option>
            <option value="X IPA 1">X IPA 1</option>
            <option value="XII IPS 1">XII IPS 1</option>
          </select>
          <select v-model="selectedTeacher" aria-label="Pilih Guru" class="rounded-md border-border text-label-sm">
            <option value="ALL">Semua Guru</option>
            <option value="GR001">GR001 — Ahmad Fauzi</option>
            <option value="GR003">GR003 — Budi Santoso</option>
            <option value="GR004">GR004 — Ratna Dewi</option>
          </select>
        </div>
      </div>

      <!-- Day Selector Pills -->
      <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          v-for="day in days"
          :key="day"
          type="button"
          @click="selectedDay = day"
          :class="selectedDay === day
            ? 'bg-primary text-on-primary'
            : 'bg-surface border border-border text-text-secondary hover:text-text-primary'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm shrink-0 cursor-pointer transition-colors"
        >
          {{ day }}
        </button>
      </div>

      <!-- Period Cards -->
      <div class="flex flex-col gap-2.5">
        <template v-for="item in filteredItems" :key="item.id">
          <div
            v-if="item.isBreak"
            class="px-3.5 py-2 rounded-lg bg-surface-subtle border border-border text-center font-label text-label-sm text-on-surface-subtle"
          >
            {{ item.time }} • {{ item.label }}
          </div>

          <article
            v-else
            class="bg-surface border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between gap-3"
          >
            <div class="min-w-0">
              <span :class="timeClass(item.variant)" class="font-mono text-mono-sm">
                {{ item.time }} • {{ item.period }}
              </span>
              <h2 class="font-headline text-title-md text-text-primary mt-0.5 truncate">{{ item.subject }}</h2>
              <p class="font-body text-body-sm text-text-secondary truncate">
                {{ item.teacher }} • {{ item.room }}
              </p>
            </div>
            <span :class="badgeClass(item.variant)" class="px-2 py-1 rounded-md font-mono text-mono-sm shrink-0">
              {{ item.code }}
            </span>
          </article>
        </template>

        <div
          v-if="filteredItems.length === 0"
          class="bg-surface border border-border rounded-xl p-6 text-center font-body text-body-sm text-text-secondary"
        >
          Tidak ada jadwal yang cocok dengan filter pada hari {{ selectedDay }}.
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { CalendarDays, Search } from 'lucide-vue-next'

const route = useRoute()
const schoolSlug = computed(() => String(route.params.schoolSlug || 'sma-testing'))
const schoolName = ref('SMA Negeri 1 Nusantara')

const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const selectedDay = ref('Senin')
const selectedClass = ref('XI IPA 2')
const selectedTeacher = ref('ALL')
const searchQuery = ref('')

const scheduleByDay = {
  Senin: [
    { id: 'sen-1', isBreak: false, time: '07:00 – 08:30', period: 'Jam 1–2', subject: 'Matematika Wajib', teacher: 'Ratna Dewi, S.Pd.', room: 'Ruang 204', code: 'GR004', variant: 'primary' },
    { id: 'sen-b', isBreak: true, time: '08:30 – 09:00', label: 'Istirahat Pagi' },
    { id: 'sen-2', isBreak: false, time: '09:00 – 10:30', period: 'Jam 3–4', subject: 'Kimia Terapan', teacher: 'Budi Santoso, S.Pd.', room: 'Ruang 204', code: 'GR003', variant: 'success' },
    { id: 'sen-3', isBreak: false, time: '10:30 – 12:00', period: 'Jam 5–6', subject: 'Bahasa Indonesia', teacher: 'Ahmad Fauzi, S.Pd.', room: 'Ruang 204', code: 'GR001', variant: 'accent' },
  ],
  Selasa: [
    { id: 'sel-1', isBreak: false, time: '07:00 – 08:30', period: 'Jam 1–2', subject: 'Bahasa Indonesia', teacher: 'Ahmad Fauzi, S.Pd.', room: 'Ruang 204', code: 'GR001', variant: 'accent' },
    { id: 'sel-b', isBreak: true, time: '08:30 – 09:00', label: 'Istirahat Pagi' },
    { id: 'sel-2', isBreak: false, time: '09:00 – 10:30', period: 'Jam 3–4', subject: 'Matematika Wajib', teacher: 'Ratna Dewi, S.Pd.', room: 'Ruang 204', code: 'GR004', variant: 'primary' },
  ],
  Rabu: [
    { id: 'rab-1', isBreak: false, time: '07:00 – 08:30', period: 'Jam 1–2', subject: 'Fisika Terapan', teacher: 'Siti Aminah, S.Pd.', room: 'Lab Fisika', code: 'GR002', variant: 'success' },
    { id: 'rab-b', isBreak: true, time: '08:30 – 09:00', label: 'Istirahat Pagi' },
    { id: 'rab-2', isBreak: false, time: '09:00 – 10:30', period: 'Jam 3–4', subject: 'Matematika Peminatan', teacher: 'Ratna Dewi, S.Pd.', room: 'Ruang 204', code: 'GR004', variant: 'primary' },
  ],
  Kamis: [
    { id: 'kam-1', isBreak: false, time: '07:00 – 08:30', period: 'Jam 1–2', subject: 'Matematika Wajib', teacher: 'Ratna Dewi, S.Pd.', room: 'Ruang 204', code: 'GR004', variant: 'primary' },
    { id: 'kam-b', isBreak: true, time: '08:30 – 09:00', label: 'Istirahat Pagi' },
    { id: 'kam-2', isBreak: false, time: '09:00 – 10:30', period: 'Jam 3–4', subject: 'Bahasa Inggris', teacher: 'Hendra Gunawan, S.E.', room: 'Ruang 204', code: 'GR005', variant: 'accent' },
  ],
  Jumat: [
    { id: 'jum-1', isBreak: false, time: '07:00 – 08:10', period: 'Jam 1–2', subject: 'Kimia Terapan', teacher: 'Budi Santoso, S.Pd.', room: 'Ruang 204', code: 'GR003', variant: 'success' },
    { id: 'jum-b', isBreak: true, time: '08:10 – 08:30', label: 'Istirahat Pagi' },
    { id: 'jum-2', isBreak: false, time: '08:30 – 09:40', period: 'Jam 3–4', subject: 'Matematika Wajib', teacher: 'Ratna Dewi, S.Pd.', room: 'Ruang 204', code: 'GR004', variant: 'primary' },
  ],
  Sabtu: [
    { id: 'sab-1', isBreak: false, time: '07:30 – 09:00', period: 'Jam 1–2', subject: 'PJOK', teacher: 'Ahmad Fauzi, S.Pd.', room: 'Lapangan', code: 'GR001', variant: 'accent' },
  ],
}

const filteredItems = computed(() => {
  const list = scheduleByDay[selectedDay.value] || []
  const q = searchQuery.value.toLowerCase()

  return list.filter((item) => {
    if (item.isBreak) return !q && selectedTeacher.value === 'ALL'
    if (selectedTeacher.value !== 'ALL' && item.code !== selectedTeacher.value) return false
    if (!q) return true
    const hay = `${item.code} ${item.subject} ${item.teacher} ${item.room}`.toLowerCase()
    return hay.includes(q)
  })
})

const timeClass = (variant) => {
  if (variant === 'success') return 'text-success'
  if (variant === 'accent') return 'text-on-accent-soft'
  return 'text-primary'
}

const badgeClass = (variant) => {
  if (variant === 'success') return 'bg-success-soft text-on-success-soft'
  if (variant === 'accent') return 'bg-accent-soft text-on-accent-soft'
  return 'bg-primary-soft text-on-primary-soft'
}
</script>
