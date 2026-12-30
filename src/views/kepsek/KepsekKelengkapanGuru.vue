<script setup>
import { computed, ref, onMounted } from 'vue'
import {
  getPrincipalTeachers,
  getPrincipalTeacherById,
  getPrincipalSchedules,
  getPrincipalJournals,
  getPrincipalGrades,
} from '../../services/api/kepsek'

const activeFilter = ref('all')
const searchQuery = ref('')
const loading = ref(true)
const error = ref('')

const detailTeacher = ref(null)
const detailLoading = ref(false)
const detailError = ref('')

const teacherDirectory = ref([])
const schedules = ref([])
const journals = ref([])
const grades = ref([])

function updateLastActive(existing, candidate) {
  if (!candidate) return existing
  if (!existing) return candidate
  return new Date(candidate) > new Date(existing) ? candidate : existing
}

function normalizeList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const teachers = computed(() => {
  const map = new Map()

  function ensureTeacher(teacherObj, teacherId) {
    const id = String(teacherId || teacherObj?.id || teacherObj?._id || teacherObj?.name || '')
    if (!id) return null
    if (!map.has(id)) {
      map.set(id, {
        id,
        name: teacherObj?.name || 'Guru',
        nip: teacherObj?.nip || '-',
        email: teacherObj?.email || '-',
        identifier: teacherObj?.identifier || '-',
        accountStatus: teacherObj?.status || null,
        subjectIds: Array.isArray(teacherObj?.subjectIds) ? teacherObj.subjectIds : [],
        tanggalLahir: teacherObj?.tanggal_lahir || null,
        createdAt: teacherObj?.createdAt || null,
        updatedAt: teacherObj?.updatedAt || null,
        subjects: new Set(),
        classes: new Set(),
        scheduleCount: 0,
        journalCount: 0,
        gradeCount: 0,
        lastActive: null,
        fromDirectory: false,
      })
    } else if (teacherObj) {
      const existing = map.get(id)
      if (teacherObj.name && existing.name === 'Guru') existing.name = teacherObj.name
      if (teacherObj.nip && existing.nip === '-') existing.nip = teacherObj.nip
      if (teacherObj.email && existing.email === '-') existing.email = teacherObj.email
      if (teacherObj.identifier && existing.identifier === '-') existing.identifier = teacherObj.identifier
      if (teacherObj.status && !existing.accountStatus) existing.accountStatus = teacherObj.status
    }
    return map.get(id)
  }

  // 1. Seed dari master data GET /teachers
  for (const t of teacherDirectory.value) {
    const entry = ensureTeacher(t, t.id || t._id)
    if (entry) entry.fromDirectory = true
  }

  // 2. Gabungkan aktivitas jadwal mengajar
  for (const s of schedules.value) {
    const entry = ensureTeacher(s.teacher, s.teacherId)
    if (!entry) continue
    entry.scheduleCount += 1
    if (s.subject?.name) entry.subjects.add(s.subject.name)
    if (s.class?.name) entry.classes.add(s.class.name)
  }

  // 3. Gabungkan aktivitas jurnal KBM
  for (const j of journals.value) {
    const entry = ensureTeacher(j.teacher, j.teacherId)
    if (!entry) continue
    entry.journalCount += 1
    if (j.subject?.name) entry.subjects.add(j.subject.name)
    if (j.class?.name) entry.classes.add(j.class.name)
    entry.lastActive = updateLastActive(entry.lastActive, j.updatedAt || j.createdAt || j.date)
  }

  // 4. Gabungkan aktivitas input nilai
  for (const g of grades.value) {
    const entry = ensureTeacher(g.teacher, g.teacherId)
    if (!entry) continue
    entry.gradeCount += 1
    if (g.subject?.name) entry.subjects.add(g.subject.name)
    if (g.class?.name) entry.classes.add(g.class.name)
    entry.lastActive = updateLastActive(entry.lastActive, g.updatedAt || g.createdAt)
  }

  return [...map.values()]
    .map((t) => {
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
        email: t.email,
        identifier: t.identifier,
        accountStatus: t.accountStatus,
        subjectIds: t.subjectIds,
        tanggalLahir: t.tanggalLahir,
        createdAt: t.createdAt,
        updatedAt: t.updatedAt,
        fromDirectory: t.fromDirectory,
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
    .sort((a, b) => a.name.localeCompare(b.name, 'id'))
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
    const matchText =
      !q || `${t.name} ${t.nip} ${t.email} ${t.subjectSummary}`.toLowerCase().includes(q)
    return matchStatus && matchText
  })
})

function formatDate(val) {
  if (!val) return '-'
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val)
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatBirthCode(code) {
  const raw = String(code || '').trim()
  if (!raw) return '-'
  if (/^\d{6}$/.test(raw)) {
    const dd = raw.slice(0, 2)
    const mm = raw.slice(2, 4)
    const yy = Number(raw.slice(4, 6))
    const year = yy <= 35 ? 2000 + yy : 1900 + yy
    return `${dd}/${mm}/${year}`
  }
  return raw
}

async function openDetail(teacher) {
  detailTeacher.value = { ...teacher }
  detailError.value = ''

  if (!teacher.fromDirectory) return
  detailLoading.value = true
  try {
    const res = await getPrincipalTeacherById(teacher.id)
    const d = res?.data || res
    if (d && typeof d === 'object') {
      detailTeacher.value = {
        ...teacher,
        name: d.name || teacher.name,
        nip: d.nip ?? teacher.nip,
        email: d.email ?? teacher.email,
        identifier: d.identifier ?? teacher.identifier,
        accountStatus: d.status ?? teacher.accountStatus,
        tanggalLahir: d.tanggal_lahir ?? teacher.tanggalLahir,
        subjectIds: Array.isArray(d.subjectIds) ? d.subjectIds : teacher.subjectIds,
        createdAt: d.createdAt ?? teacher.createdAt,
        updatedAt: d.updatedAt ?? teacher.updatedAt,
      }
    }
  } catch (err) {
    detailError.value = err?.message || 'Gagal memuat detail akun guru dari server.'
  } finally {
    detailLoading.value = false
  }
}

async function fetchAll() {
  loading.value = true
  error.value = ''
  try {
    const [tRes, sRes, jRes, gRes] = await Promise.all([
      getPrincipalTeachers({ limit: 100 }),
      getPrincipalSchedules({ limit: 100 }),
      getPrincipalJournals({ limit: 100 }),
      getPrincipalGrades({ limit: 100 }),
    ])
    teacherDirectory.value = normalizeList(tRes)
    schedules.value = normalizeList(sRes)
    journals.value = normalizeList(jRes)
    grades.value = normalizeList(gRes)
  } catch (err) {
    error.value = err?.message || 'Gagal memuat data kelengkapan guru.'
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
        <p class="text-xs text-slate-500">
          Daftar guru dari data induk (<code class="font-mono">GET /teachers</code>) digabung dengan jadwal, jurnal KBM, dan nilai
        </p>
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
        <span class="text-xs font-medium text-slate-500">Total Guru Terdaftar</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ counts.all }} Guru</span>
        <span class="text-xs text-slate-500">Data induk sekolah</span>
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
        placeholder="Cari nama, NIP, email, atau mapel..."
        class="w-full sm:w-72 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm"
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
              <th class="px-4 py-3">Akun</th>
              <th class="px-4 py-3 text-center">Jadwal</th>
              <th class="px-4 py-3 text-center">Jurnal Masuk</th>
              <th class="px-4 py-3 text-center">Input Nilai</th>
              <th class="px-4 py-3">Aktif Terakhir</th>
              <th class="px-4 py-3">Status Input</th>
              <th class="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="t in filteredTeachers" :key="t.id" class="hover:bg-slate-50">
              <td class="px-4 py-3.5">
                <p class="font-medium text-slate-900">{{ t.name }}</p>
                <p class="text-xs text-slate-500">
                  {{ t.nip !== '-' ? `NIP ${t.nip} • ` : '' }}{{ t.subjectSummary }} • {{ t.classCount }} kelas
                </p>
              </td>
              <td class="px-4 py-3.5">
                <span
                  v-if="t.accountStatus"
                  class="px-2 py-0.5 rounded-full text-xs font-medium"
                  :class="t.accountStatus === 'active' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'"
                >
                  {{ t.accountStatus === 'active' ? 'Aktif' : 'Nonaktif' }}
                </span>
                <span v-else class="text-xs text-slate-400">-</span>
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
                  class="whitespace-nowrap px-2.5 py-0.5 rounded-full text-xs font-medium"
                  :class="t.status === 'complete' ? 'bg-green-100 text-green-800' : t.status === 'progress' ? 'bg-blue-50 text-blue-800' : 'bg-amber-100 text-amber-800'"
                >
                  {{ t.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3.5 text-right">
                <button
                  type="button"
                  class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                  @click="openDetail(t)"
                >
                  Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Tidak ada guru yang cocok dengan filter atau pencarian saat ini.
      </div>
    </article>

    <!-- Modal Detail Guru (GET /teachers/{id}) -->
    <div
      v-if="detailTeacher"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="detailTeacher = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-md w-full p-5 shadow-xl flex flex-col gap-3.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h2 class="font-semibold text-slate-900 text-base">{{ detailTeacher.name }}</h2>
            <p class="text-xs text-slate-500">NIP: {{ detailTeacher.nip || '-' }}</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="detailTeacher = null">
            Tutup
          </button>
        </div>

        <div v-if="detailLoading" class="py-3 text-xs text-slate-500">Memuat detail guru...</div>
        <div v-else-if="detailError" class="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          {{ detailError }}
        </div>

        <dl class="grid grid-cols-2 gap-x-4 gap-y-2 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div>
            <dt class="text-slate-500">Email</dt>
            <dd class="font-medium text-slate-900 break-all">{{ detailTeacher.email || '-' }}</dd>
          </div>
          <div>
            <dt class="text-slate-500">Status Akun</dt>
            <dd class="font-medium text-slate-900 capitalize">
              {{ detailTeacher.accountStatus === 'active' ? 'Aktif' : detailTeacher.accountStatus === 'inactive' ? 'Nonaktif' : '-' }}
            </dd>
          </div>
          <div>
            <dt class="text-slate-500">Identifier</dt>
            <dd class="font-mono text-slate-900">{{ detailTeacher.identifier || '-' }}</dd>
          </div>
          <div>
            <dt class="text-slate-500">Tgl. Lahir</dt>
            <dd class="font-mono text-slate-900">{{ formatBirthCode(detailTeacher.tanggalLahir) }}</dd>
          </div>
        </dl>

        <div class="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div><p class="text-xs text-slate-500">Jadwal</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.scheduleCount }}</p></div>
          <div><p class="text-xs text-slate-500">Jurnal</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.journalCount }}</p></div>
          <div><p class="text-xs text-slate-500">Nilai</p><p class="font-mono font-semibold text-slate-900">{{ detailTeacher.gradeCount }}</p></div>
        </div>

        <div class="text-xs text-slate-600 space-y-1">
          <p><span class="font-medium text-slate-800">Mata pelajaran:</span> {{ detailTeacher.subjectSummary }}</p>
          <p v-if="detailTeacher.classList.length">
            <span class="font-medium text-slate-800">Kelas diampu:</span> {{ detailTeacher.classList.join(', ') }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
