<template>
  <div class="min-h-screen bg-background text-text-primary font-body antialiased">
    <!-- Public Header (No Login Required) -->
    <header class="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-border px-gutter-md lg:px-gutter-xl py-3">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div class="flex items-center gap-gutter-sm">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 overflow-hidden"
            :class="schoolLogo ? 'bg-surface border border-border' : 'bg-primary text-on-primary'"
          >
            <img
              v-if="schoolLogo"
              :src="schoolLogo"
              :alt="`Logo ${schoolName}`"
              class="w-full h-full object-contain p-0.5"
            />
            <CalendarDays v-else class="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="font-headline text-title-lg text-text-primary">{{ schoolName }}</h1>
              <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">
                Jadwal Resmi
              </span>
            </div>
            <p class="font-body text-body-sm text-text-secondary">
              Jadwal Pelajaran Sekolah • Semester {{ semesterLabel }}
            </p>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
      <!-- Public Filter & Search Bar -->
      <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-gutter-md">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
            <button
              v-for="tab in tabs"
              :key="tab.value"
              type="button"
              @click="activeMode = tab.value"
              :class="activeMode === tab.value
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-on-surface-subtle hover:text-text-primary'"
              class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>

        <div v-if="activeMode !== 'semua'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="relative">
            <Search class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              v-model.trim="searchQuery"
              type="text"
              placeholder="Cari mapel, guru, atau kelas..."
              class="w-full pl-9 rounded-md border-border text-body-sm"
            >
          </div>
          <select
            v-model="selectedClass"
            aria-label="Pilih Kelas"
            class="rounded-md border-border text-body-sm"
          >
            <option v-if="activeMode !== 'kelas'" value="ALL">Semua Kelas</option>
            <option v-for="cls in classOptions" :key="cls" :value="cls">
              Kelas {{ cls }}
            </option>
          </select>
          <select
            v-model="selectedTeacher"
            aria-label="Pilih Guru"
            class="rounded-md border-border text-body-sm"
          >
            <option v-if="activeMode !== 'guru'" value="ALL">Semua Guru</option>
            <option v-for="teacher in teacherOptions" :key="teacher" :value="teacher">
              {{ teacher }}
            </option>
          </select>
          <select
            v-model="selectedDay"
            aria-label="Pilih Hari"
            class="rounded-md border-border text-body-sm"
          >
            <option value="ALL">Senin – Sabtu</option>
            <option v-for="d in dayOptions" :key="d.value" :value="d.value">
              {{ d.label }}
            </option>
          </select>
        </div>
      </section>

      <!-- Loading / Error -->
      <div
        v-if="loading"
        class="bg-surface border border-border rounded-xl p-10 text-center text-text-secondary text-body-sm"
      >
        Memuat jadwal pelajaran...
      </div>

      <div
        v-else-if="errorMessage"
        role="alert"
        class="bg-surface border border-error/40 rounded-xl p-6 text-center text-error text-body-sm"
      >
        {{ errorMessage }}
      </div>

      <div
        v-else-if="schedules.length === 0"
        class="bg-surface border border-border rounded-xl p-10 text-center text-text-secondary text-body-sm"
      >
        Jadwal pelajaran untuk semester aktif belum tersedia.
      </div>

      <!-- Mode: Jadwal Per Kelas & Jadwal Guru (Weekly Grid) -->
      <article
        v-else-if="activeMode === 'kelas' || activeMode === 'guru'"
        class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
      >
        <div class="px-4 py-3 border-b border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-headline text-title-md text-text-primary">{{ tableTitle }}</h2>
          <span class="font-label text-label-sm text-on-surface-subtle">
            {{ gridSchedules.length }} Sesi Pelajaran
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-32">Jam</th>
                <th
                  v-for="day in visibleDays"
                  :key="day.value"
                  class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle"
                >
                  {{ day.label }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="slot in timeSlotRows" :key="slot.key">
                <td class="px-3 py-3 bg-surface-subtle/50 border-r border-border align-top whitespace-nowrap">
                  <p class="font-mono text-mono-sm font-medium text-text-primary">{{ slot.startTime }} – {{ slot.endTime }}</p>
                </td>
                <td v-for="day in visibleDays" :key="day.value" class="px-2.5 py-2.5 align-top">
                  <div class="flex flex-col gap-1.5">
                    <div
                      v-for="(item, idx) in getCellItems(day.value, slot)"
                      :key="idx"
                      :class="slotColorClass(item.subject?.name || '')"
                      class="p-2.5 rounded-lg"
                    >
                      <p class="font-label text-label-sm">{{ item.subject?.name || '-' }}</p>
                      <p class="text-label-sm mt-0.5 opacity-90">
                        {{ activeMode === 'guru' ? `Kelas ${item.class?.name || '-'}` : (item.teacher?.name || '-') }}
                      </p>
                    </div>
                    <span
                      v-if="getCellItems(day.value, slot).length === 0"
                      class="text-text-muted text-label-sm"
                    >
                      —
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Mode: Semua Kelas (Modern Matrix Timetable) -->
      <article
        v-else
        class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden"
      >
        <div class="px-4 py-3 border-b border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-headline text-title-md text-text-primary">Matriks Jadwal Seluruh Kelas</h2>
          <span class="font-label text-label-sm text-on-surface-subtle">
            {{ classOptions.length }} Kelas • {{ schedules.length }} Sesi
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead class="sticky top-0 z-20 bg-surface-subtle border-b border-border">
              <tr>
                <th class="md:sticky md:left-0 md:z-30 bg-surface-subtle px-2 py-2.5 font-label text-label-sm text-on-surface-subtle border-r border-border w-[72px] min-w-[72px] max-w-[72px] text-center">
                  Hari
                </th>
                <th class="md:sticky md:left-[72px] md:z-30 bg-surface-subtle px-2 py-2.5 font-label text-label-sm text-on-surface-subtle border-r border-border w-[96px] min-w-[96px] max-w-[96px] whitespace-nowrap text-center">
                  Jam
                </th>
                <th
                  v-for="cls in classOptions"
                  :key="cls"
                  class="px-2.5 py-2.5 font-label text-label-sm text-text-primary border-r border-border min-w-[130px] sm:min-w-[150px] whitespace-nowrap text-center"
                >
                  {{ cls }}
                </th>
              </tr>
            </thead>
            <tbody class="font-body">
              <template v-for="(group, gIdx) in matrixByDay" :key="group.day">
                <tr v-if="gIdx > 0" class="bg-primary-soft/60">
                  <td :colspan="classOptions.length + 2" class="h-2 p-0 border-y border-primary/20"></td>
                </tr>
                <tr
                  v-for="(slot, sIdx) in group.slots"
                  :key="`${group.day}-${slot.key}`"
                  :class="slot.isBreak ? 'bg-warning-soft border-y border-warning/40' : 'hover:bg-surface-subtle/30 border-b border-border'"
                >
                  <td
                    v-if="sIdx === 0"
                    :rowspan="group.slots.length"
                    class="md:sticky md:left-0 md:z-10 bg-surface-subtle px-1.5 py-2 font-headline text-[11px] sm:text-label-sm text-text-primary border-r border-border text-center align-middle whitespace-nowrap w-[72px] min-w-[72px] max-w-[72px]"
                  >
                    {{ group.label }}
                  </td>
                  <td
                    class="md:sticky md:left-[72px] md:z-10 px-1.5 py-2 font-mono text-[10px] sm:text-[11px] border-r border-border whitespace-nowrap align-middle text-center w-[96px] min-w-[96px] max-w-[96px]"
                    :class="slot.isBreak ? 'bg-warning-soft text-on-warning-soft font-semibold' : 'bg-surface text-text-secondary'"
                  >
                    {{ slot.startTime }}–{{ slot.endTime }}
                  </td>
                  <td
                    v-if="slot.isBreak"
                    :colspan="classOptions.length"
                    class="px-3 py-2 text-left font-label text-[11px] font-semibold text-on-warning-soft bg-warning-soft tracking-wide whitespace-nowrap"
                  >
                    <span class="md:sticky md:left-[180px] inline-block">{{ slot.label }}</span>
                  </td>
                  <template v-else>
                    <td
                      v-for="cls in classOptions"
                      :key="cls"
                      class="px-2 py-1.5 border-r border-border align-top min-w-[130px] sm:min-w-[150px]"
                      :class="getMatrixCell(group.day, slot, cls).length === 0 ? 'bg-surface-subtle/70' : ''"
                    >
                      <div
                        v-for="(item, iIdx) in getMatrixCell(group.day, slot, cls)"
                        :key="iIdx"
                        class="mb-1 last:mb-0"
                      >
                        <p class="font-label text-[11px] text-text-primary leading-tight">
                          {{ item.subject?.name || '-' }}
                        </p>
                        <p class="text-[10px] text-text-secondary leading-tight truncate">
                          {{ item.teacher?.name || '-' }}
                        </p>
                      </div>
                      <span
                        v-if="getMatrixCell(group.day, slot, cls).length === 0"
                        class="inline-block w-full text-center text-text-muted text-[10px] italic py-1"
                      >
                        Kosong
                      </span>
                    </td>
                  </template>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </article>

      <!-- Daftar Guru Pengajar (Compact, hanya tampil di mode Jadwal Per Kelas) -->
      <article v-if="activeMode === 'kelas' && teacherDirectory.length > 0" class="bg-surface border border-border rounded-xl p-4 shadow-sm">
        <h3 class="font-headline text-title-sm text-text-primary mb-2">Daftar Guru Pengajar</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 font-body text-xs">
          <div
            v-for="teacher in teacherDirectory"
            :key="teacher.name"
            class="px-2.5 py-1.5 rounded-md bg-surface-subtle"
          >
            <p class="font-label text-xs text-text-primary truncate">{{ teacher.name }}</p>
            <p class="text-[11px] text-text-secondary truncate">{{ teacher.subjects }}</p>
          </div>
        </div>
      </article>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { CalendarDays, Search } from 'lucide-vue-next'
import { httpList } from '../../services/http'

const route = useRoute()
const schoolSlug = computed(() => String(route.params.schoolSlug || 'sma-testing'))
const schoolLogo = ref('')
const schoolProfileName = ref('')
const schoolName = computed(() => schoolProfileName.value || schoolSlug.value.toUpperCase().replace(/-/g, ' '))

const tabs = [
  { value: 'kelas', label: 'Jadwal Per Kelas' },
  { value: 'guru', label: 'Jadwal Guru' },
  { value: 'semua', label: 'Semua Kelas' },
]

const dayOptions = [
  { value: 'senin', label: 'Senin' },
  { value: 'selasa', label: 'Selasa' },
  { value: 'rabu', label: 'Rabu' },
  { value: 'kamis', label: 'Kamis' },
  { value: 'jumat', label: 'Jumat' },
  { value: 'sabtu', label: 'Sabtu' },
]

const dayOrder = { senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 }
const dayLabel = (d) => dayOptions.find((o) => o.value === String(d || '').toLowerCase())?.label || d || '-'

const toMinutes = (t) => {
  if (!t || !t.includes(':')) return 0
  const [h, m] = t.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

const activeMode = ref('kelas')
const searchQuery = ref('')
const selectedClass = ref('ALL')
const selectedTeacher = ref('ALL')
const selectedDay = ref('ALL')

const loading = ref(false)
const errorMessage = ref('')
const schedules = ref([])

const semesterLabel = computed(() => {
  const sem = String(schedules.value[0]?.semester || '').toLowerCase()
  if (sem === 'genap') return 'Genap'
  if (sem === 'ganjil') return 'Ganjil'
  return 'Aktif'
})

const classOptions = computed(() =>
  [...new Set(schedules.value.map((s) => s.class?.name).filter(Boolean))].sort()
)

const teacherOptions = computed(() =>
  [...new Set(schedules.value.map((s) => s.teacher?.name).filter(Boolean))].sort()
)

const visibleDays = computed(() => {
  if (selectedDay.value === 'ALL') return dayOptions
  return dayOptions.filter((d) => d.value === selectedDay.value)
})

const filteredSchedules = computed(() => {
  const sortFn = (a, b) => {
    const da = dayOrder[a.day] || 99
    const db = dayOrder[b.day] || 99
    if (da !== db) return da - db
    return toMinutes(a.startTime) - toMinutes(b.startTime)
  }

  if (activeMode.value === 'semua') {
    return [...schedules.value].sort(sortFn)
  }

  const q = searchQuery.value.toLowerCase()
  return schedules.value
    .filter((item) => {
      if (selectedDay.value !== 'ALL' && item.day !== selectedDay.value) return false
      if (activeMode.value !== 'guru' && selectedClass.value !== 'ALL' && item.class?.name !== selectedClass.value) return false
      if (activeMode.value !== 'kelas' && selectedTeacher.value !== 'ALL' && item.teacher?.name !== selectedTeacher.value) return false
      if (activeMode.value === 'kelas' && selectedTeacher.value !== 'ALL' && item.teacher?.name !== selectedTeacher.value) return false
      if (q) {
        const hay = `${item.subject?.name || ''} ${item.teacher?.name || ''} ${item.class?.name || ''} ${item.day || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    .sort(sortFn)
})

const gridSchedules = computed(() => {
  if (activeMode.value === 'kelas') {
    if (selectedClass.value === 'ALL' && classOptions.value[0]) {
      return filteredSchedules.value.filter((s) => s.class?.name === classOptions.value[0])
    }
    return filteredSchedules.value
  }
  if (activeMode.value === 'guru') {
    if (selectedTeacher.value === 'ALL' && teacherOptions.value[0]) {
      return filteredSchedules.value.filter((s) => s.teacher?.name === teacherOptions.value[0])
    }
    return filteredSchedules.value
  }
  return filteredSchedules.value
})

const timeSlotRows = computed(() => {
  const map = new Map()
  for (const s of gridSchedules.value) {
    const key = `${s.startTime}-${s.endTime}`
    if (!map.has(key)) {
      map.set(key, { key, startTime: s.startTime, endTime: s.endTime })
    }
  }
  return [...map.values()].sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime))
})

const getCellItems = (dayVal, slot) =>
  gridSchedules.value.filter(
    (s) => s.day === dayVal && s.startTime === slot.startTime && s.endTime === slot.endTime
  )

const matrixByDay = computed(() => {
  return dayOptions
    .map((d) => {
      const dayItems = schedules.value.filter((s) => s.day === d.value)
      if (dayItems.length === 0) return null
      const slotMap = new Map()
      for (const s of dayItems) {
        const key = `${s.startTime}-${s.endTime}`
        if (!slotMap.has(key)) {
          slotMap.set(key, { key, startTime: s.startTime, endTime: s.endTime, isBreak: false, count: 0 })
        }
        slotMap.get(key).count++
      }
      const sorted = [...slotMap.values()].sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime))
      // Deteksi jeda dari slot reguler (count >= 2) agar 1 slot kustom yang overlap tidak menghilangkan baris istirahat
      const regularSlots = sorted.filter((s) => s.count >= 2)
      const basis = regularSlots.length >= 2 ? regularSlots : sorted
      const breakRows = []
      let prevEndMin = 0
      let prevEndStr = ''
      for (const slot of basis) {
        const startMin = toMinutes(slot.startTime)
        const endMin = toMinutes(slot.endTime)
        if (prevEndMin > 0 && startMin > prevEndMin) {
          const diff = startMin - prevEndMin
          breakRows.push({
            key: `break-${prevEndStr}-${slot.startTime}`,
            startTime: prevEndStr,
            endTime: slot.startTime,
            isBreak: true,
            label: diff >= 30 ? `ISTIRAHAT / ISHOMA (${diff} Menit)` : `ISTIRAHAT (${diff} Menit)`,
          })
        }
        if (endMin > prevEndMin) {
          prevEndMin = endMin
          prevEndStr = slot.endTime
        }
      }
      const combined = [...sorted, ...breakRows].sort((a, b) => {
        const diff = toMinutes(a.startTime) - toMinutes(b.startTime)
        if (diff !== 0) return diff
        return a.isBreak ? -1 : 1
      })
      return { day: d.value, label: d.label, slots: combined }
    })
    .filter(Boolean)
})

const getMatrixCell = (dayVal, slot, className) =>
  schedules.value.filter(
    (s) =>
      s.day === dayVal &&
      s.startTime === slot.startTime &&
      s.endTime === slot.endTime &&
      s.class?.name === className
  )

const tableTitle = computed(() => {
  if (activeMode.value === 'guru') {
    const name = selectedTeacher.value !== 'ALL' ? selectedTeacher.value : (teacherOptions.value[0] || '-')
    return `Jadwal Mengajar: ${name}`
  }
  const cls = selectedClass.value !== 'ALL' ? selectedClass.value : (classOptions.value[0] || '-')
  return `Jadwal Kelas ${cls}`
})

const teacherDirectory = computed(() => {
  const map = new Map()
  const q = searchQuery.value.toLowerCase()
  for (const s of schedules.value) {
    const name = s.teacher?.name
    if (!name) continue
    if (!map.has(name)) map.set(name, new Set())
    if (s.subject?.name) map.get(name).add(s.subject.name)
  }
  return [...map.entries()]
    .map(([name, set]) => ({ name, subjects: [...set].join(', ') || '-' }))
    .filter((t) => !q || t.name.toLowerCase().includes(q) || t.subjects.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name))
})

const slotColorClass = (subjectName) => {
  const hash = subjectName.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const palette = [
    'bg-primary-soft text-on-primary-soft',
    'bg-accent-soft text-on-accent-soft',
    'bg-success-soft text-on-success-soft',
  ]
  return palette[hash % palette.length]
}

async function loadPublicSchedules() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await httpList('/public/schedule', { page: 1, limit: 100 })
    const items = Array.isArray(res?.data) ? res.data : []
    const total = res?.meta?.total ?? items.length
    const all = [...items]

    if (total > 100) {
      const pages = Math.min(Math.ceil(total / 100), 10)
      for (let p = 2; p <= pages; p++) {
        const nextRes = await httpList('/public/schedule', { page: p, limit: 100 })
        if (Array.isArray(nextRes?.data)) all.push(...nextRes.data)
      }
    }

    schedules.value = all
    if (classOptions.value[0] && selectedClass.value === 'ALL') {
      selectedClass.value = classOptions.value[0]
    }
    if (teacherOptions.value[0] && selectedTeacher.value === 'ALL') {
      selectedTeacher.value = teacherOptions.value[0]
    }
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat jadwal publik.'
  } finally {
    loading.value = false
  }
}

function updateFavicon(logoUrl) {
  if (!logoUrl) return
  let link = document.querySelector("link[rel~='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.href = logoUrl
}

async function loadSchoolProfile() {
  const slug = schoolSlug.value
  try {
    const cached = localStorage.getItem(`sims_school_profile_${slug}`)
    if (cached) {
      const parsed = JSON.parse(cached)
      if (parsed?.logo_sekolah) {
        schoolLogo.value = parsed.logo_sekolah
        updateFavicon(parsed.logo_sekolah)
      }
      if (parsed?.schoolName) schoolProfileName.value = parsed.schoolName
    }
  } catch {}

  try {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
    const res = await fetch(`${baseUrl}/api/v1/${encodeURIComponent(slug)}/school-profile`)
    if (!res.ok) return
    const json = await res.json().catch(() => null)
    const data = json?.data || json
    if (data?.logo_sekolah) {
      schoolLogo.value = data.logo_sekolah
      updateFavicon(data.logo_sekolah)
    }
    if (data?.schoolName) schoolProfileName.value = data.schoolName
  } catch {
    // Abaikan jika endpoint membutuhkan login; halaman publik tetap terbuka tanpa login
  }
}

onMounted(() => {
  loadSchoolProfile()
  loadPublicSchedules()
})
</script>
