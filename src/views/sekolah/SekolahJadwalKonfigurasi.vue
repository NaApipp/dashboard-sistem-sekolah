<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="inline-flex flex-wrap rounded-lg bg-surface-subtle p-1 border border-border gap-1">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          @click="activeTab = tab.id"
          :class="activeTab === tab.id
            ? 'bg-surface text-text-primary shadow-sm'
            : 'text-on-surface-subtle hover:text-text-primary'"
          class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="flex items-center gap-2">
        <span
          v-if="activeTaLabel"
          class="px-2.5 py-1 rounded-md bg-surface-subtle border border-border font-label text-label-sm text-text-secondary"
        >
          {{ activeTaLabel }}
        </span>
        <button
          type="button"
          :disabled="loading"
          @click="loadAll"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer disabled:opacity-50"
        >
          <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': loading }" />
          <span>Muat Ulang</span>
        </button>
      </div>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/40 bg-error/10 text-error text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Tab 1: Kode & Tugas Guru -->
    <section v-if="activeTab === 'kode-guru'" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">
            Direktori Guru &amp; Penugasan Mengajar
          </h2>
          <p class="font-body text-body-sm text-text-secondary">
            Data guru, mata pelajaran yang diampu, dan hari mengajar aktif dari API backend.
          </p>
        </div>
        <router-link
          :to="tenantPath('/sekolah/guru')"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm transition-colors"
        >
          Kelola Data Guru
        </router-link>
      </div>

      <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kode / NIP</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Guru</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran Diampu</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Hari Terjadwal</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-if="loading && teacherRows.length === 0">
                <td colspan="5" class="px-4 py-6 text-center text-text-secondary">Memuat data guru...</td>
              </tr>
              <tr v-else-if="teacherRows.length === 0">
                <td colspan="5" class="px-4 py-6 text-center text-text-secondary">Belum ada data guru.</td>
              </tr>
              <tr v-for="teacher in teacherRows" :key="teacher.id" class="hover:bg-surface-subtle/40 transition-colors">
                <td class="px-4 py-3 font-mono font-medium text-primary whitespace-nowrap">
                  {{ teacher.nip || teacher.shortCode }}
                </td>
                <td class="px-4 py-3 font-medium text-text-primary">{{ teacher.name }}</td>
                <td class="px-4 py-3 text-text-primary">{{ teacher.subjectLabel }}</td>
                <td class="px-4 py-3 text-text-secondary whitespace-nowrap">{{ teacher.daysLabel }}</td>
                <td class="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    @click="openTeacherScheduleModal(teacher)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    Lihat Jadwal
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </section>

    <!-- Tab 2: Jam Pelajaran & Istirahat -->
    <section v-if="activeTab === 'jam-pelajaran'" class="flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="font-headline text-title-lg text-text-primary">
            Konfigurasi Hari Aktif, Jam Pelajaran &amp; Istirahat
          </h2>
        </div>
        <button
          type="button"
          @click="saveTimeConfig"
          class="px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-sm cursor-pointer transition-colors"
        >
          Simpan Konfigurasi
        </button>
      </div>

      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-4">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
          <div>
            <p class="font-label text-label-md text-text-primary">Hari Aktif Sekolah</p>
            <p class="font-body text-body-sm text-text-secondary">Pilih ketentuan hari belajar yang berlaku di sekolah.</p>
          </div>
          <div class="inline-flex rounded-lg bg-surface-subtle p-1 border border-border gap-1">
            <button
              type="button"
              @click="dayMode = '5'"
              :class="dayMode === '5' ? 'bg-surface text-text-primary shadow-sm' : 'text-on-surface-subtle'"
              class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
            >
              Senin – Jumat (5 Hari)
            </button>
            <button
              type="button"
              @click="dayMode = '6'"
              :class="dayMode === '6' ? 'bg-surface text-text-primary shadow-sm' : 'text-on-surface-subtle'"
              class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
            >
              Senin – Sabtu (6 Hari)
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-body text-body-sm">
          <div
            v-for="slot in timeSlots"
            :key="slot.label"
            class="p-3 rounded-lg"
            :class="slot.isBreak ? 'bg-warning-soft' : 'bg-surface-subtle'"
          >
            <span
              class="font-label text-label-sm"
              :class="slot.isBreak ? 'text-on-warning-soft' : 'text-on-surface-subtle'"
            >
              {{ slot.label }}
            </span>
            <p
              class="font-mono mt-1"
              :class="slot.isBreak ? 'text-on-warning-soft' : 'text-text-primary'"
            >
              {{ slot.startTime || slot.start }} – {{ slot.endTime || slot.end }}
            </p>
          </div>
        </div>
      </article>
    </section>

    <!-- Tab 3: Manajemen Konflik (Real-time dari /schedules) -->
    <section v-if="activeTab === 'konflik'" class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Daftar Konflik Penjadwalan ({{ conflictPairs.length }})
      </h2>

      <div
        v-if="conflictPairs.length === 0"
        class="p-6 rounded-xl bg-surface border border-success/40 text-success font-body text-body-sm"
      >
        Tidak ada konflik guru maupun kelas yang terdeteksi pada {{ activeTaLabel || 'semester aktif' }}.
      </div>

      <div v-else class="flex flex-col gap-3">
        <article
          v-for="(pair, idx) in conflictPairs"
          :key="idx"
          class="p-4 rounded-xl bg-surface border border-error flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div>
            <span class="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm">
              {{ pair.reason }}
            </span>
            <p class="font-medium text-text-primary mt-1">
              {{ pair.a.teacher?.name || 'Guru' }} • {{ dayLabel(pair.a.day) }} {{ pair.a.startTime }}–{{ pair.a.endTime }}
            </p>
            <p class="text-body-sm text-text-secondary">
              {{ pair.a.class?.name }} ({{ pair.a.subject?.name }}) bentrok dengan {{ pair.b.class?.name }} ({{ pair.b.subject?.name }})
            </p>
          </div>
          <router-link
            :to="{ path: tenantPath('/sekolah/jadwal'), query: { tab: 'sekolah', classId: pair.b.classId } }"
            class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm shrink-0 text-center"
          >
            Perbaiki di Jadwal
          </router-link>
        </article>
      </div>
    </section>

    <!-- Tab 4: Publikasi Jadwal Publik -->
    <section v-if="activeTab === 'publikasi'" class="flex flex-col gap-gutter-md">
      <h2 class="font-headline text-title-lg text-text-primary">
        Status Publikasi Portal Jadwal Publik
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
        <article class="p-4 rounded-xl bg-surface border border-border shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Total Sesi di Portal Publik</span>
          <p class="font-headline text-headline-md text-text-primary tabular-nums mt-1">
            {{ publicCount }}
          </p>
        </article>
        <article class="p-4 rounded-xl bg-surface border border-border shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Tahun Ajaran &amp; Semester Aktif</span>
          <p class="font-headline text-title-md text-text-primary mt-2">
            {{ activeTaLabel || '-' }}
          </p>
        </article>
        <article class="p-4 rounded-xl bg-surface border border-border shadow-sm">
          <span class="font-label text-label-sm text-text-secondary">Konflik Aktif</span>
          <p
            class="font-headline text-headline-md tabular-nums mt-1"
            :class="conflictPairs.length > 0 ? 'text-error' : 'text-success'"
          >
            {{ conflictPairs.length }}
          </p>
        </article>
      </div>

      <div class="p-4 rounded-xl bg-surface border border-border flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="font-label text-label-md text-text-primary">
            URL Portal Jadwal Publik Sekolah
          </p>
        </div>
        <div class="flex items-center gap-2">
          <router-link
            :to="tenantPath('/sekolah/jadwal')"
            class="px-4 py-2 rounded-md border border-border font-label text-label-sm hover:bg-surface-subtle transition-colors"
          >
            Edit Jadwal
          </router-link>
          <router-link
            :to="tenantPath('/jadwal')"
            target="_blank"
            class="px-4 py-2 rounded-md bg-success text-on-primary font-label text-label-sm hover:bg-success/90 transition-colors"
          >
            Buka Portal Publik
          </router-link>
        </div>
      </div>
    </section>

    <!-- Modal: Jadwal Khusus 1 Guru -->
    <div
      v-if="selectedTeacherModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="selectedTeacherModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-2xl w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-start justify-between gap-3 border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Jadwal Mengajar: {{ selectedTeacherModal.name }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              {{ selectedTeacherModal.nip || selectedTeacherModal.shortCode }} • {{ selectedTeacherModal.subjectLabel }}
            </p>
          </div>
          <button
            type="button"
            class="p-1 text-text-secondary cursor-pointer"
            aria-label="Tutup modal"
            @click="selectedTeacherModal = null"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <div v-if="selectedTeacherSchedules.length === 0" class="py-8 text-center text-text-secondary text-body-sm">
          Guru ini belum memiliki jadwal mengajar pada {{ activeTaLabel || 'semester aktif' }}.
        </div>

        <div v-else class="overflow-x-auto border border-border rounded-xl">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Hari</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Jam</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                <th class="px-4 py-2.5 font-label text-label-sm text-on-surface-subtle">Mata Pelajaran</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="s in selectedTeacherSchedules" :key="getId(s)">
                <td class="px-4 py-2.5 font-medium text-text-primary">{{ dayLabel(s.day) }}</td>
                <td class="px-4 py-2.5 font-mono text-mono-sm">{{ s.startTime }} – {{ s.endTime }}</td>
                <td class="px-4 py-2.5">{{ s.class?.name || '-' }}</td>
                <td class="px-4 py-2.5">{{ s.subject?.name || '-' }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex items-center justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            class="px-4 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer hover:bg-surface-subtle"
            @click="selectedTeacherModal = null"
          >
            Tutup
          </button>
          <router-link
            :to="{ path: tenantPath('/sekolah/jadwal'), query: { tab: 'guru', teacherId: selectedTeacherModal.id } }"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm"
          >
            Buka di Grid Jadwal
          </router-link>
        </div>
      </div>
    </div>

    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { CheckCircle2, RefreshCw, X } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { httpList } from '../../services/http'
import { getTahunAjaranList } from '../../services/api/tahunAjaran'
import { getGuruList } from '../../services/api/guru'
import { getMapelList } from '../../services/api/mapel'
import { getSchedules } from '../../services/api/schedule'
import {
  DEFAULT_SCHEDULE_SETTINGS,
  getScheduleSettings,
  updateScheduleSettings,
} from '../../services/api/scheduleSettings'

const activeTab = ref('kode-guru')
const selectedTeacherModal = ref(null)
const dayOrder = { senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 }

const openTeacherScheduleModal = (teacher) => {
  selectedTeacherModal.value = teacher
}

const selectedTeacherSchedules = computed(() => {
  if (!selectedTeacherModal.value) return []
  return schedules.value
    .filter((s) => s.teacherId === selectedTeacherModal.value.id)
    .sort((a, b) => {
      const da = dayOrder[a.day] || 99
      const db = dayOrder[b.day] || 99
      if (da !== db) return da - db
      return toMinutes(a.startTime) - toMinutes(b.startTime)
    })
})
const loading = ref(false)
const errorMessage = ref('')
const activeTaLabel = ref('')
const publicCount = ref('-')

const teachers = ref([])
const subjects = ref([])
const schedules = ref([])

const dayMode = ref('6')
const settingsSource = ref('local')
const timeSlots = ref(DEFAULT_SCHEDULE_SETTINGS.slots)

const extractList = (res) => (Array.isArray(res) ? res : (res?.data || res?.items || []))
const getId = (item) => String(item?.id ?? item?._id ?? '')

const dayLabels = {
  senin: 'Senin',
  selasa: 'Selasa',
  rabu: 'Rabu',
  kamis: 'Kamis',
  jumat: 'Jumat',
  sabtu: 'Sabtu',
}
const dayLabel = (d) => dayLabels[String(d || '').toLowerCase()] || d || '-'

const toMinutes = (timeStr) => {
  if (!timeStr || !timeStr.includes(':')) return 0
  const [h, m] = timeStr.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

const isOverlapping = (aS, aE, bS, bE) =>
  toMinutes(aS) < toMinutes(bE) && toMinutes(bS) < toMinutes(aE)

const conflictPairs = computed(() => {
  const pairs = []
  const list = schedules.value
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i]
      const b = list[j]
      if (a.day !== b.day) continue
      if (a.academicYearId !== b.academicYearId) continue
      if (a.semester !== b.semester) continue
      if (!isOverlapping(a.startTime, a.endTime, b.startTime, b.endTime)) continue
      const sameTeacher = a.teacherId && a.teacherId === b.teacherId
      const sameClass = a.classId && a.classId === b.classId
      if (sameTeacher || sameClass) {
        pairs.push({
          a,
          b,
          reason: sameTeacher && sameClass
            ? 'Konflik Guru & Kelas'
            : sameTeacher
              ? 'Konflik Guru'
              : 'Konflik Kelas',
        })
      }
    }
  }
  return pairs
})

const tabs = computed(() => [
  { id: 'kode-guru', label: 'Kode & Tugas Guru' },
  { id: 'jam-pelajaran', label: 'Jam Pelajaran & Istirahat' },
  { id: 'konflik', label: `Manajemen Konflik (${conflictPairs.value.length})` },
  { id: 'publikasi', label: 'Alur Publikasi Jadwal' },
])

const teacherRows = computed(() => {
  const subjectMap = new Map(subjects.value.map((s) => [getId(s), s.name]))
  return teachers.value.map((t, idx) => {
    const tid = getId(t)
    const tSchedules = schedules.value.filter((s) => s.teacherId === tid)
    const fromIds = Array.isArray(t.subjectIds)
      ? t.subjectIds.map((id) => subjectMap.get(String(id))).filter(Boolean)
      : []
    const fromSched = tSchedules.map((s) => s.subject?.name).filter(Boolean)
    const uniqueSubjects = [...new Set([...fromIds, ...fromSched])]
    const uniqueDays = [...new Set(tSchedules.map((s) => dayLabel(s.day)))]

    return {
      id: tid,
      nip: t.nip || '',
      shortCode: `GR${String(idx + 1).padStart(3, '0')}`,
      name: t.name || 'Guru',
      subjectLabel: uniqueSubjects.length > 0 ? uniqueSubjects.join(', ') : '-',
      daysLabel: uniqueDays.length > 0 ? uniqueDays.join(', ') : 'Belum ada jadwal',
    }
  })
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const saveTimeConfig = async () => {
  const activeDays = dayMode.value === '5'
    ? ['senin', 'selasa', 'rabu', 'kamis', 'jumat']
    : ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
  const res = await updateScheduleSettings({ activeDays, slots: timeSlots.value })
  settingsSource.value = res.source
  showToast(
    res.source === 'api'
      ? `Pengaturan ${dayMode.value === '5' ? 'Senin–Jumat' : 'Senin–Sabtu'} disimpan ke server.`
      : `Pengaturan ${dayMode.value === '5' ? 'Senin–Jumat' : 'Senin–Sabtu'} disimpan secara lokal (API BE belum tersedia).`
  )
}

async function loadAll() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [taRes, guruRes, mapelRes] = await Promise.all([
      getTahunAjaranList({ page: 1, limit: 100 }),
      getGuruList({ page: 1, limit: 100 }),
      getMapelList({ page: 1, limit: 100 }),
    ])

    const tas = extractList(taRes)
    teachers.value = extractList(guruRes)
    subjects.value = extractList(mapelRes)

    const activeTa = tas.find((t) => t.isActive) || tas[0]
    if (activeTa) {
      const sem = String(activeTa.activeSemester || 'ganjil').toLowerCase()
      activeTaLabel.value = `TA ${activeTa.year} • ${sem.toUpperCase()}`
      const schedRes = await getSchedules({
        page: 1,
        limit: 100,
        academicYearId: getId(activeTa),
        semester: sem,
      })
      schedules.value = extractList(schedRes)
    } else {
      schedules.value = []
    }

    const pubRes = await httpList('/public/schedule', { limit: 1 }).catch(() => null)
    publicCount.value = pubRes?.meta?.total != null ? String(pubRes.meta.total) : '-'
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat konfigurasi jadwal dari server.'
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  const sRes = await getScheduleSettings()
  settingsSource.value = sRes.source
  dayMode.value = sRes.data.activeDays.includes('sabtu') ? '6' : '5'
  timeSlots.value = sRes.data.slots
  loadAll()
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
