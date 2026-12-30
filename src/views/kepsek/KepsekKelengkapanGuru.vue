<script setup>
import { computed, ref, onMounted } from 'vue'
import {
  getPrincipalSchedules,
  getPrincipalJournals,
  getPrincipalGrades,
} from '../../services/api/kepsek'

const activeFilter = ref('all')
const searchQuery = ref('')
const loading = ref(true)
const error = ref('')
const detailTeacher = ref(null)

const schedules = ref([])
const journals = ref([])
const grades = ref([])

function updateLastActive(existing, candidate) {
  if (!candidate) return existing
  if (!existing) return candidate
  return new Date(candidate) > new Date(existing) ? candidate : existing
}

const teachers = computed(() => {
  const map = new Map()

  function ensureTeacher(teacherObj, teacherId) {
    const id = teacherId || teacherObj?.id || teacherObj?.name
    if (!id) return null
    if (!map.has(id)) {
      map.set(id, {
        id,
        name: teacherObj?.name || 'Guru',
        nip: teacherObj?.nip || '-',
        subjects: new Set(),
        classes: new Set(),
        scheduleCount: 0,
        journalCount: 0,
        gradeCount: 0,
        lastActive: null,
      })
    }
    return map.get(id)
  }

  for (const s of schedules.value) {
    const t = ensureTeacher(s.teacher, s.teacherId)
    if (!t) continue
    t.scheduleCount += 1
    if (s.subject?.name) t.subjects.add(s.subject.name)
    if (s.class?.name) t.classes.add(s.class.name)
  }

  for (const j of journals.value) {
    const t = ensureTeacher(j.teacher, j.teacherId)
    if (!t) continue
    t.journalCount += 1
    if (j.subject?.name) t.subjects.add(j.subject.name)
    if (j.class?.name) t.classes.add(j.class.name)
    t.lastActive = updateLastActive(t.lastActive, j.updatedAt || j.createdAt || j.date)
  }

  for (const g of grades.value) {
    const t = ensureTeacher(g.teacher, g.teacherId)
    if (!t) continue
    t.gradeCount += 1
    if (g.subject?.name) t.subjects.add(g.subject.name)
    if (g.class?.name) t.classes.add(g.class.name)
    t.lastActive = updateLastActive(t.lastActive, g.updatedAt || g.createdAt)
  }

  return [...map.values()].map((t) => {
    let status = 'pending'
    let statusLabel = 'Belum Input'
    if (t.journalCount > 0 && t.gradeCount > 0) {
      status = 'complete'
      statusLabel = 'Lengkap'
    } else if (t.journalCount > 0 || t.gradeCount > 0) {
      status = 'progress'
      statusLabel = 'Sebagian'
    }
    return {
      id: t.id,
      name: t.name,
      nip: t.nip,
      subjectSummary: [...t.subjects].join(', ') || '-',
      classCount: t.classes.size,
      classList: [...t.classes],
      scheduleCount: t.scheduleCount,
      journalCount: t.journalCount,
      gradeCount: t.gradeCount,
      lastActive: t.lastActive,
      status,
      statusLabel,
    }
  })
})

const counts = computed(() => ({
  all: teachers.value.length,
  complete: teachers.value.filter((t) => t.status === 'complete').length,
  progress: teachers.value.filter((t) => t.status === 'progress').length,
  pending: teachers.value.filter((t) => t.status === 'pending').length,
}))

const filteredTeachers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return teachers.value.filter((t) => {
    const matchStatus = activeFilter.value === 'all' || t.status === activeFilter.value
    const matchText = !q || `${t.name} ${t.nip} ${t.subjectSummary}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

async function fetchAll() {
  loading.value = true
  error.value = ''
  try {
    const [sRes, jRes, gRes] = await Promise.all([
      getPrincipalSchedules({ limit: 100 }),
      getPrincipalJournals({ limit: 100 }),
      getPrincipalGrades({ limit: 100 }),
    ])
    schedules.value = Array.isArray(sRes) ? sRes : sRes?.data || []
    journals.value = Array.isArray(jRes) ? jRes : jRes?.data || []
    grades.value = Array.isArray(gRes) ? gRes : gRes?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat data kelengkapan guru.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchAll)
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring Kelengkapan Input Guru</h1>
        <p class="text-xs text-slate-500">Agregasi real-time dari jadwal mengajar, jurnal KBM, dan input nilai</p>
      </div>
      <button
        type="button"
        class="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
        @click="fetchAll"
      >
        Muat Ulang
      </button>
    </header>

    <section aria-label="Ringkasan KPI Kelengkapan Guru" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total Guru Tercatat</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.all }} Guru</span>
        <span class="text-xs text-slate-500">Dari jadwal, jurnal &amp; nilai</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Jurnal &amp; Nilai Ada</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ counts.complete }} Guru</span>
        <span class="text-xs text-green-800">Aktif di kedua modul</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Input Sebagian</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ counts.progress }} Guru</span>
        <span class="text-xs text-blue-800">Baru jurnal atau nilai</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Belum Ada Input</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ counts.pending }} Guru</span>
        <span class="text-xs text-amber-800">Perlu pemantauan</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="tab in [
            { key: 'all', label: `Semua (${counts.all})` },
            { key: 'complete', label: `Lengkap (${counts.complete})` },
            { key: 'progress', label: `Sebagian (${counts.progress})` },
            { key: 'pending', label: `Belum Input (${counts.pending})` },
          ]"
          :key="tab.key"
          type="button"
          class="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors"
          :class="activeFilter === tab.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          @click="activeFilter = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Cari nama guru atau mapel..."
        class="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
      />
    </section>

    <article class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-sm text-slate-500">Memuat data kelengkapan guru...</div>

      <div v-else-if="error" class="p-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-red-700">{{ error }}</p>
        <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchAll">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="filteredTeachers.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="px-4 py-3">Nama Guru &amp; Mapel</th>
              <th class="px-4 py-3 text-center">Jadwal</th>
              <th class="px-4 py-3 text-center">Jurnal Masuk</th>
              <th class="px-4 py-3 text-center">Input Nilai</th>
              <th class="px-4 py-3">Aktif Terakhir</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="t in filteredTeachers" :key="t.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ t.name }}</p>
                <p class="text-xs text-slate-500">{{ t.subjectSummary }} • {{ t.classCount }} kelas</p>
              </td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums">{{ t.scheduleCount }}</td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="t.journalCount > 0 ? 'text-green-700 font-semibold' : 'text-amber-700'">
                {{ t.journalCount }}
              </td>
              <td class="px-4 py-3.5 text-center font-mono text-xs tabular-nums" :class="t.gradeCount > 0 ? 'text-green-700 font-semibold' : 'text-amber-700'">
                {{ t.gradeCount }}
              </td>
              <td class="px-4 py-3.5 text-xs text-slate-500 tabular-nums">{{ formatDate(t.lastActive) }}</td>
              <td class="px-4 py-3.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="t.status === 'complete' ? 'bg-green-100 text-green-800' : t.status === 'progress' ? 'bg-blue-50 text-blue-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ t.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="detailTeacher = t"
                >
                  Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Belum ada data aktivitas guru yang tercatat.
      </div>
    </article>

    <div
      v-if="detailTeacher"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailTeacher = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-md w-full p-5 shadow-xl flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-slate-900">{{ detailTeacher.name }}</h2>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailTeacher = null">
            Tutup
          </button>
        </div>
        <p class="text-xs text-slate-500">NIP: {{ detailTeacher.nip }} • {{ detailTeacher.subjectSummary }}</p>
        <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div><p class="text-xs text-slate-500">Jadwal</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.scheduleCount }}</p></div>
          <div><p class="text-xs text-slate-500">Jurnal</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.journalCount }}</p></div>
          <div><p class="text-xs text-slate-500">Nilai</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.gradeCount }}</p></div>
        </div>
        <div v-if="detailTeacher.classList.length" class="text-xs text-slate-600">
          <span class="font-medium text-slate-800">Kelas diampu:</span> {{ detailTeacher.classList.join(', ') }}
        </div>
      </div>
    </div>
  </div>
</template>
