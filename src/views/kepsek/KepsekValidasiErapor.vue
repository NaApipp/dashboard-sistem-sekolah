<script setup>
import { computed, reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import {
  getPrincipalReportCards,
  getPrincipalReportCardById,
  getPrincipalReportCardSettings,
  updatePrincipalReportCardSettings,
} from '../../services/api/kepsek'

const route = useRoute()

const reportCards = ref([])
const loading = ref(true)
const error = ref('')
const semesterFilter = ref('')
const statusFilter = ref('')
const searchQuery = ref('')

const settingsOpen = ref(false)
const settingsSaving = ref(false)
const settingsForm = reactive({
  raporMode: 'semester',
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
  principalSignature: '',
})

const schoolProfile = ref({
  schoolName: '',
  logo_sekolah: '',
  logoPemda: '',
  logoTutWuriHandayani: '',
  kopBaris1: '',
  kopBaris2: '',
  alamatLengkap: '',
  teleponEmailKop: '',
})

const classDetail = ref(null)
const studentDetail = ref(null)
const detailLoading = ref(false)
const toastMessage = ref('')
let toastTimer = null

function showToast(msg) {
  toastMessage.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 2800)
}

const groupedClasses = computed(() => {
  const map = new Map()
  for (const rc of reportCards.value) {
    const clsId = rc.class?.id || rc.class?.name || 'unknown'
    if (!map.has(clsId)) {
      map.set(clsId, {
        key: clsId,
        className: rc.class?.name || 'Tanpa Kelas',
        grade: rc.class?.grade || '-',
        homeroomName: rc.homeroomTeacher?.name || '-',
        academicYear: rc.academicYear?.year || '-',
        semester: rc.semester || '-',
        items: [],
        validated: 0,
        forwarded: 0,
        published: 0,
        scoreSum: 0,
        scoreCount: 0,
      })
    }
    const g = map.get(clsId)
    g.items.push(rc)
    if (rc.status === 'published') g.published += 1
    else if (rc.status === 'forwarded_to_tu') g.forwarded += 1
    else if (rc.status === 'validated') g.validated += 1
    if (rc.averageScore !== null && rc.averageScore !== undefined && !Number.isNaN(Number(rc.averageScore))) {
      g.scoreSum += Number(rc.averageScore)
      g.scoreCount += 1
    }
  }
  return [...map.values()].map((g) => ({
    ...g,
    totalStudents: g.items.length,
    averageScore: g.scoreCount > 0 ? g.scoreSum / g.scoreCount : null,
  }))
})

const filteredClasses = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return groupedClasses.value.filter((g) => {
    if (!q) return true
    return `${g.className} ${g.homeroomName} ${g.grade}`.toLowerCase().includes(q)
  })
})

const kpiCounts = computed(() => {
  let validated = 0
  let forwarded = 0
  let published = 0
  for (const rc of reportCards.value) {
    if (rc.status === 'published') published += 1
    else if (rc.status === 'forwarded_to_tu') forwarded += 1
    else if (rc.status === 'validated') validated += 1
  }
  return {
    classes: groupedClasses.value.length,
    total: reportCards.value.length,
    validated,
    forwarded,
    published,
  }
})

function formatScore(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return '-'
  return Number(val).toFixed(1).replace('.', ',')
}

function formatStatusLabel(status) {
  if (status === 'published') return 'Diterbitkan'
  if (status === 'forwarded_to_tu') return 'Diteruskan ke TU'
  if (status === 'validated') return 'Divalidasi'
  return status || '-'
}

function statusBadgeClass(status) {
  if (status === 'published') return 'bg-green-100 text-green-800'
  if (status === 'forwarded_to_tu') return 'bg-amber-100 text-amber-800'
  return 'bg-blue-50 text-blue-800'
}

async function fetchReportCards() {
  loading.value = true
  error.value = ''
  try {
    const params = { limit: 100 }
    if (semesterFilter.value) params.semester = semesterFilter.value
    if (statusFilter.value) params.status = statusFilter.value
    const res = await getPrincipalReportCards(params)
    reportCards.value = Array.isArray(res) ? res : res?.data || []
  } catch (err) {
    error.value = err.message || 'Gagal memuat daftar E-Rapor.'
  } finally {
    loading.value = false
  }
}

async function fetchSettings() {
  try {
    const res = await getPrincipalReportCardSettings()
    const data = res?.data || res
    if (data) {
      settingsForm.raporMode = data.raporMode || 'semester'
      settingsForm.endorsementPlace = data.endorsementPlace || ''
      settingsForm.endorsementDate = data.endorsementDate || ''
      settingsForm.principalTitle = data.principalTitle || 'Kepala Sekolah'
      settingsForm.principalName = data.principalName || ''
      settingsForm.principalNip = data.principalNip || ''
      settingsForm.principalSignature = data.principalSignature || ''
    }
  } catch {
    // ignore if settings not yet configured
  }
}

async function saveSettings() {
  settingsSaving.value = true
  try {
    await updatePrincipalReportCardSettings({
      raporMode: settingsForm.raporMode,
      endorsementPlace: settingsForm.endorsementPlace || null,
      endorsementDate: settingsForm.endorsementDate || null,
      principalTitle: settingsForm.principalTitle || 'Kepala Sekolah',
      principalName: settingsForm.principalName || null,
      principalNip: settingsForm.principalNip || null,
    })
    settingsOpen.value = false
    showToast('Pengaturan administrasi & pengesahan E-Rapor berhasil disimpan.')
  } catch (err) {
    showToast(err.message || 'Gagal menyimpan pengaturan E-Rapor.')
  } finally {
    settingsSaving.value = false
  }
}

function normalizeMediaUrl(raw) {
  const val = String(raw || '').trim()
  if (!val) return ''
  if (/^(https?:|data:|blob:)/i.test(val)) return val
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
  return `${baseUrl}/${val.replace(/^\/+/, '')}`
}

function getActiveSlug() {
  return String(route.params.schoolSlug || localStorage.getItem('sims_current_slug') || '').trim()
}

function mergeSchoolProfile(src) {
  if (!src || typeof src !== 'object') return
  const prev = schoolProfile.value
  schoolProfile.value = {
    schoolName: src.schoolName ?? src.name ?? prev.schoolName ?? '',
    logo_sekolah: src.logo_sekolah ?? src.logoUrl ?? src.schoolLogo ?? prev.logo_sekolah ?? '',
    logoPemda: src.logoPemda ?? src.logo_pemda ?? src.pemdaLogo ?? prev.logoPemda ?? '',
    logoTutWuriHandayani:
      src.logoTutWuriHandayani ?? src.logo_tut_wuri_handayani ?? src.tutWuriLogo ?? prev.logoTutWuriHandayani ?? '',
    kopBaris1: src.kopBaris1 ?? src.kop_baris_1 ?? src.headerLine1 ?? prev.kopBaris1 ?? '',
    kopBaris2: src.kopBaris2 ?? src.kop_baris_2 ?? src.headerLine2 ?? prev.kopBaris2 ?? '',
    alamatLengkap: src.alamatLengkap ?? src.address ?? prev.alamatLengkap ?? '',
    teleponEmailKop: src.teleponEmailKop ?? src.contactLine ?? prev.teleponEmailKop ?? '',
  }
}

function loadCachedSchoolProfile() {
  try {
    const slug = getActiveSlug()
    const keys = slug
      ? [`sims_school_profile_${slug}`, `sims_school_settings_${slug}`, 'sims_school_profile']
      : ['sims_school_profile']
    for (const key of keys) {
      const raw = localStorage.getItem(key)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      mergeSchoolProfile(parsed?.data || parsed?.school || parsed)
    }
  } catch {
    // ignore storage errors
  }
}

async function fetchSchoolProfileFromApi() {
  const slug = getActiveSlug()
  if (!slug) return
  try {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api-ternant-v2.vercel.app'
    const sessionRaw = sessionStorage.getItem(`session:${slug}`)
    const session = sessionRaw ? JSON.parse(sessionRaw) : null
    const token = session?.accessToken || session?.token || ''
    const res = await fetch(`${baseUrl}/api/v1/${encodeURIComponent(slug)}/school-profile`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    if (!res.ok) return
    const json = await res.json().catch(() => null)
    const data = json?.data || json
    if (data) mergeSchoolProfile(data)
  } catch {
    // ignore if endpoint restricted to super_service
  }
}

const resolvedSchool = computed(() => {
  const s = studentDetail.value?.school || {}
  const cache = schoolProfile.value
  return {
    logoPemda: normalizeMediaUrl(s.logoPemda || s.logo_pemda || cache.logoPemda || ''),
    logoSekolah: normalizeMediaUrl(s.logo_sekolah || s.logoUrl || cache.logo_sekolah || ''),
    logoTutWuri: normalizeMediaUrl(
      s.logoTutWuriHandayani || s.logo_tut_wuri_handayani || s.tutWuriLogo || cache.logoTutWuriHandayani || ''
    ),
    kopBaris1: s.kopBaris1 || cache.kopBaris1 || 'PEMERINTAH / YAYASAN',
    kopBaris2: s.kopBaris2 || cache.kopBaris2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN',
    schoolName: s.schoolName || s.name || cache.schoolName || 'SEKOLAH',
    alamatLengkap: s.alamatLengkap || s.address || cache.alamatLengkap || '',
    teleponEmailKop: s.teleponEmailKop || s.contactLine || cache.teleponEmailKop || '',
  }
})

function resolvePhase(grade) {
  const g = String(grade || '').trim().toUpperCase()
  if (g === '10' || g === 'X') return 'E'
  if (g === '11' || g === '12' || g === 'XI' || g === 'XII') return 'F'
  return '-'
}

function formatDecisionLabel(card) {
  const raw = String(card?.promotionDecision || card?.promotion?.decision || '').trim().toLowerCase()
  if (!raw) return '-'
  const target = card?.promotedToGrade ? ` (${card.promotedToGrade})` : ''
  if (raw === 'promoted' || raw === 'naik' || raw === 'naik_kelas') return `Naik Kelas${target}`
  if (raw === 'retained' || raw === 'tinggal' || raw === 'tinggal_kelas') return 'Tinggal Kelas'
  if (raw === 'graduated' || raw === 'lulus') return 'Lulus'
  if (raw === 'not_graduated' || raw === 'tidak_lulus') return 'Tidak Lulus'
  return card.promotionDecision
}

async function openStudentReport(rc) {
  detailLoading.value = true
  try {
    const res = await getPrincipalReportCardById(rc.id)
    const data = res?.data || res
    studentDetail.value = data
    if (data?.school) mergeSchoolProfile(data.school)
  } catch {
    studentDetail.value = rc
  } finally {
    detailLoading.value = false
  }
}

function printStudentReport() {
  const prevTitle = document.title
  const studentName = String(studentDetail.value?.student?.name || 'Siswa')
    .trim()
    .replace(/\s+/g, '_')
  const className = String(studentDetail.value?.class?.name || '')
    .trim()
    .replace(/\s+/g, '_')
  document.title = className ? `Rapor_${studentName}_${className}` : `Rapor_${studentName}`
  window.print()
  setTimeout(() => {
    document.title = prevTitle
  }, 500)
}

onMounted(() => {
  loadCachedSchoolProfile()
  fetchSchoolProfileFromApi()
  fetchReportCards()
  fetchSettings()
})
</script>

<template>
  <div class="flex flex-col gap-6 max-w-6xl w-full mx-auto">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="font-headline text-xl font-semibold text-slate-900">Monitoring &amp; Pengaturan E-Rapor</h1>
        <p class="text-xs text-slate-500">
          Mode Rapor: <span class="font-semibold capitalize">{{ settingsForm.raporMode === 'promotion' ? 'Kenaikan Kelas' : 'Semester' }}</span>
          • Pantau status validasi wali kelas hingga terbit ke siswa
        </p>
      </div>
    </header>

    <section aria-label="Ringkasan Validasi Rapor" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Total E-Rapor</span>
        <span class="text-3xl font-bold text-slate-900 tabular-nums">{{ kpiCounts.total }}</span>
        <span class="text-xs text-slate-500">{{ kpiCounts.classes }} kelas tercatat</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Divalidasi Wali</span>
        <span class="text-3xl font-bold text-blue-600 tabular-nums">{{ kpiCounts.validated }}</span>
        <span class="text-xs text-slate-500">Menunggu diteruskan / cetak</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Diteruskan ke TU</span>
        <span class="text-3xl font-bold text-amber-700 tabular-nums">{{ kpiCounts.forwarded }}</span>
        <span class="text-xs text-amber-800">Siap diproses TU</span>
      </article>
      <article class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col gap-1">
        <span class="text-xs font-medium text-slate-500">Sudah Diterbitkan</span>
        <span class="text-3xl font-bold text-green-700 tabular-nums">{{ kpiCounts.published }}</span>
        <span class="text-xs text-green-800">Tersedia di portal siswa</span>
      </article>
    </section>

    <section class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
      <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-semibold text-base text-slate-900">Rekap E-Rapor Per Kelas</h2>
          <p class="text-xs text-slate-500">Validasi &amp; penerbitan dilakukan oleh wali kelas; kepala sekolah mengelola pengaturan pengesahan.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Cari kelas atau wali..."
            class="rounded-lg border border-slate-200 bg-slate-50 text-xs py-1.5 px-3"
          />
          <select
            v-model="semesterFilter"
            @change="fetchReportCards"
            aria-label="Filter Semester"
            class="rounded-lg border border-slate-200 text-xs font-medium py-1.5 px-2.5"
          >
            <option value="">Semua Semester</option>
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </select>
          <select
            v-model="statusFilter"
            @change="fetchReportCards"
            aria-label="Filter Status"
            class="rounded-lg border border-slate-200 text-xs font-medium py-1.5 px-2.5"
          >
            <option value="">Semua Status</option>
            <option value="validated">Divalidasi</option>
            <option value="forwarded_to_tu">Diteruskan ke TU</option>
            <option value="published">Diterbitkan</option>
          </select>
        </div>
      </div>

      <div v-if="loading" class="p-12 text-center text-sm text-slate-500">Memuat data E-Rapor...</div>

      <div v-else-if="error" class="p-6 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-red-700">{{ error }}</p>
        <button type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs cursor-pointer" @click="fetchReportCards">
          Coba Lagi
        </button>
      </div>

      <div v-else-if="filteredClasses.length > 0" class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-100 border-b border-slate-200 text-xs font-medium text-slate-600">
              <th class="py-3 px-4">Kelas</th>
              <th class="py-3 px-4">Wali Kelas</th>
              <th class="py-3 px-4 text-center">Jumlah Siswa</th>
              <th class="py-3 px-4 text-center">Rata-rata</th>
              <th class="py-3 px-4 text-center">Divalidasi</th>
              <th class="py-3 px-4 text-center">Ke TU</th>
              <th class="py-3 px-4 text-center">Terbit</th>
              <th class="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-sm">
            <tr v-for="row in filteredClasses" :key="row.key" class="hover:bg-slate-50">
              <td class="py-3.5 px-4">
                <p class="font-semibold text-slate-900">{{ row.className }}</p>
                <p class="text-xs text-slate-500 capitalize">{{ row.academicYear }} • {{ row.semester }}</p>
              </td>
              <td class="py-3.5 px-4">{{ row.homeroomName }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums">{{ row.totalStudents }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs font-semibold text-blue-600 tabular-nums">
                {{ formatScore(row.averageScore) }}
              </td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums">{{ row.validated }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums text-amber-700">{{ row.forwarded }}</td>
              <td class="py-3.5 px-4 text-center font-mono text-xs tabular-nums text-green-700 font-semibold">{{ row.published }}</td>
              <td class="py-3.5 px-4 text-right">
                <button
                  type="button"
                  class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium hover:bg-slate-200 cursor-pointer"
                  @click="classDetail = row"
                >
                  Lihat Siswa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-sm text-slate-500">
        Belum ada E-Rapor yang divalidasi atau diterbitkan.
      </div>
    </section>

    <!-- Modal Pengaturan Pengesahan Rapor (PUT /report-cards/settings) -->
    <div
      v-if="settingsOpen"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="settingsOpen = false"
    >
      <form
        @submit.prevent="saveSettings"
        class="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-5 shadow-xl flex flex-col gap-4"
      >
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">Pengaturan Administrasi &amp; Pengesahan Rapor</h2>
            <p class="text-xs text-slate-500">Tersimpan global untuk seluruh E-Rapor sekolah</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="settingsOpen = false">
            Tutup
          </button>
        </div>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Mode Rapor</span>
          <select v-model="settingsForm.raporMode" class="rounded-lg border border-slate-200 text-sm py-2 px-3">
            <option value="semester">Rapor Semester</option>
            <option value="promotion">Rapor Kenaikan Kelas / Kelulusan</option>
          </select>
        </label>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Kota Pengesahan</span>
            <input v-model="settingsForm.endorsementPlace" type="text" placeholder="Contoh: Jakarta" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Tanggal Pengesahan</span>
            <input v-model="settingsForm.endorsementDate" type="text" placeholder="Contoh: 20 Desember 2026" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
        </div>

        <label class="flex flex-col gap-1">
          <span class="text-xs font-medium text-slate-700">Jabatan Penandatangan</span>
          <input v-model="settingsForm.principalTitle" type="text" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
        </label>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">Nama Kepala Sekolah</span>
            <input v-model="settingsForm.principalName" type="text" class="rounded-lg border border-slate-200 text-sm py-2 px-3" />
          </label>
          <label class="flex flex-col gap-1">
            <span class="text-xs font-medium text-slate-700">NIP Kepala Sekolah</span>
            <input v-model="settingsForm.principalNip" type="text" class="rounded-lg border border-slate-200 text-sm font-mono py-2 px-3" />
          </label>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-50 cursor-pointer"
            @click="settingsOpen = false"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="settingsSaving"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer disabled:opacity-50"
          >
            {{ settingsSaving ? 'Menyimpan...' : 'Simpan Pengaturan' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Modal Daftar Siswa di Kelas -->
    <div
      v-if="classDetail"
      class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      @click.self="classDetail = null"
    >
      <div class="bg-white rounded-xl border border-slate-200 max-w-2xl w-full p-5 shadow-xl flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h2 class="font-semibold text-slate-900">E-Rapor Kelas {{ classDetail.className }}</h2>
            <p class="text-xs text-slate-500">Wali Kelas: {{ classDetail.homeroomName }} • {{ classDetail.totalStudents }} siswa</p>
          </div>
          <button type="button" class="text-xs text-slate-500 hover:text-slate-900 cursor-pointer" @click="classDetail = null">Tutup</button>
        </div>
        <div class="divide-y divide-slate-200">
          <div
            v-for="rc in classDetail.items"
            :key="rc.id"
            class="py-3 flex items-center justify-between gap-3"
          >
            <div>
              <p class="text-sm font-medium text-slate-900">{{ rc.student?.name || '-' }}</p>
              <p class="font-mono text-xs text-slate-500">NISN: {{ rc.student?.nisn || '-' }}</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-mono text-xs font-semibold text-blue-600 tabular-nums">{{ formatScore(rc.averageScore) }}</span>
              <!-- <span class="px-2 py-0.5 rounded-full text-xs font-medium" :class="statusBadgeClass(rc.status)">
                {{ formatStatusLabel(rc.status) }}
              </span> -->
              <button
                type="button"
                class="text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                @click="openStudentReport(rc)"
              >
                Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail Rapor Siswa -->
    <Teleport to="body">
      <div
        v-if="studentDetail || detailLoading"
        class="kepsek-print-portal-root fixed inset-0 z-[60] bg-slate-900/50 flex items-center justify-center p-4"
        @click.self="studentDetail = null"
      >
      <div class="bg-white rounded-xl border border-slate-200 max-w-4xl w-full p-5 sm:p-7 shadow-xl flex flex-col gap-4 max-h-[92vh] overflow-y-auto print:shadow-none print:border-0 print:max-h-none print:overflow-visible print:p-0">
        <div v-if="detailLoading" class="py-12 text-center text-sm text-slate-500 print:hidden">
          Memuat detail rapor...
        </div>
        <template v-else-if="studentDetail">
          <div class="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 print:hidden">
            <div>
              <h2 class="font-semibold text-slate-900">
                Pratinjau Rapor — {{ studentDetail.student?.name || '-' }}
              </h2>
              <p class="text-xs text-slate-500">
                {{ studentDetail.class?.name || '-' }} • Rata-rata: {{ formatScore(studentDetail.averageScore) }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer"
                @click="printStudentReport"
              >
                Cetak / PDF
              </button>
              <button
                type="button"
                class="px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                @click="studentDetail = null"
              >
                Tutup
              </button>
            </div>
          </div>

          <section class="relative overflow-hidden flex flex-col justify-between gap-4 text-[11.5px] leading-snug text-black bg-white px-7 py-6 border border-black/15 print:border-0 print:px-4 print:py-3">
            <!-- Watermark Tut Wuri Handayani -->
            <img
              v-if="resolvedSchool.logoTutWuri"
              :src="resolvedSchool.logoTutWuri"
              alt=""
              aria-hidden="true"
              class="pointer-events-none select-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] object-contain opacity-[0.06] mix-blend-multiply z-0"
            />

            <div class="relative z-10 flex flex-col gap-3">
              <!-- Kop Surat dari API -->
              <header class="grid grid-cols-[76px_minmax(0,1fr)_76px] items-center gap-3 text-black pb-3 mb-1 w-full border-b-[3px] border-black shadow-[inset_0_-6px_0_0_#fff,inset_0_-7.5px_0_0_#000]">
                <div v-if="resolvedSchool.logoPemda" class="w-[76px] h-[76px] shrink-0 flex items-center justify-center overflow-hidden mx-auto">
                  <img :src="resolvedSchool.logoPemda" alt="Logo Pemerintah Daerah" class="max-w-full max-h-full w-auto h-auto object-contain block mix-blend-multiply" />
                </div>
                <div v-else class="w-[76px] h-[76px] shrink-0 border border-black flex items-center justify-center text-[9px] font-bold tracking-wider text-center leading-tight mx-auto">
                  PEMDA
                </div>

                <div class="flex flex-col items-center justify-center text-center min-w-0 w-full px-2">
                  <p class="text-[11.5px] font-semibold uppercase tracking-[0.08em] leading-[1.3]">{{ resolvedSchool.kopBaris1 }}</p>
                  <p class="text-[12.5px] font-bold uppercase tracking-[0.06em] leading-[1.3]">{{ resolvedSchool.kopBaris2 }}</p>
                  <p class="text-[17.5px] font-extrabold uppercase tracking-[0.04em] leading-[1.2] mt-0.5">{{ resolvedSchool.schoolName }}</p>
                  <p v-if="resolvedSchool.alamatLengkap" class="text-[10px] font-normal leading-[1.3] mt-1">{{ resolvedSchool.alamatLengkap }}</p>
                  <p v-if="resolvedSchool.teleponEmailKop" class="text-[9.5px] font-normal leading-[1.25] mt-0.5">{{ resolvedSchool.teleponEmailKop }}</p>
                </div>

                <div v-if="resolvedSchool.logoSekolah" class="w-[76px] h-[76px] shrink-0 flex items-center justify-center overflow-hidden mx-auto">
                  <img :src="resolvedSchool.logoSekolah" alt="Logo Sekolah" class="max-w-full max-h-full w-auto h-auto object-contain block mix-blend-multiply" />
                </div>
                <div v-else-if="resolvedSchool.logoPemda" class="w-[76px] h-[76px] shrink-0 border border-black flex items-center justify-center text-[9px] font-bold tracking-wider text-center leading-tight mx-auto">
                  SEKOLAH
                </div>
                <div v-else class="w-[76px] h-[76px] shrink-0" aria-hidden="true"></div>
              </header>

              <!-- Judul Rapor -->
              <h3 class="text-center font-bold text-[14.5px] tracking-tight">
                {{
                  settingsForm.raporMode === 'promotion' || studentDetail.promotionDecision
                    ? 'Laporan Hasil Belajar (Rapor) & Keputusan Kenaikan Kelas'
                    : 'Laporan Hasil Belajar (Rapor)'
                }}
              </h3>

              <!-- Identitas Siswa 2 Kolom Sejajar -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[11px] print:grid-cols-2 print:gap-x-6">
                <div class="grid grid-cols-[120px_10px_1fr]"><span>Nama Peserta Didik</span><span>:</span><span class="font-semibold">{{ studentDetail.student?.name || '-' }}</span></div>
                <div class="grid grid-cols-[115px_10px_1fr]"><span>Kelas</span><span>:</span><span>{{ studentDetail.class?.name || '-' }}</span></div>
                <div class="grid grid-cols-[120px_10px_1fr]"><span>NISN</span><span>:</span><span class="font-mono">{{ studentDetail.student?.nisn || '-' }}</span></div>
                <div class="grid grid-cols-[115px_10px_1fr]"><span>Fase</span><span>:</span><span>{{ resolvePhase(studentDetail.class?.grade) }}</span></div>
                <div class="grid grid-cols-[120px_10px_1fr]"><span>Sekolah</span><span>:</span><span>{{ resolvedSchool.schoolName }}</span></div>
                <div class="grid grid-cols-[115px_10px_1fr]"><span>Semester</span><span>:</span><span class="capitalize">{{ studentDetail.semester || '-' }}</span></div>
                <div class="grid grid-cols-[120px_10px_1fr]"><span>Alamat</span><span>:</span><span>{{ studentDetail.student?.address || '-' }}</span></div>
                <div class="grid grid-cols-[115px_10px_1fr]"><span>Tahun Pelajaran</span><span>:</span><span>{{ studentDetail.academicYear?.year || '-' }}</span></div>
              </div>

              <!-- Tabel Nilai -->
              <table class="w-full border-collapse border border-black text-[11px] bg-transparent">
                <thead>
                  <tr class="bg-slate-100 text-black">
                    <th class="border border-black px-2 py-1.5 w-11 text-center font-semibold">No</th>
                    <th class="border border-black px-3 py-1.5 text-left font-semibold">Mata Pelajaran</th>
                    <th class="border border-black px-2 py-1.5 w-20 text-center font-semibold">Nilai Akhir</th>
                    <th class="border border-black px-3 py-1.5 text-left font-semibold">Capaian Kompetensi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(s, idx) in studentDetail.subjects || []" :key="s.subjectId || idx">
                    <td class="border border-black px-2 py-1.5 text-center tabular-nums">{{ idx + 1 }}</td>
                    <td class="border border-black px-3 py-1.5">{{ s.subjectName || s.subjectCode || '-' }}</td>
                    <td class="border border-black px-2 py-1.5 text-center tabular-nums">{{ s.finalScore ?? '-' }}</td>
                    <td class="border border-black px-3 py-1.5">{{ s.description || '-' }}</td>
                  </tr>
                  <tr v-if="!studentDetail.subjects || studentDetail.subjects.length === 0">
                    <td colspan="4" class="border border-black px-3 py-3 text-center">Belum ada rincian nilai mapel.</td>
                  </tr>
                </tbody>
              </table>

              <!-- Ketidakhadiran + Catatan & Keputusan Sejajar -->
              <div class="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 items-start print:grid-cols-[240px_1fr]">
                <table class="w-full border-collapse border border-black text-[11px] bg-white">
                  <thead>
                    <tr class="bg-slate-100 text-black">
                      <th colspan="2" class="border border-black px-3 py-1 text-center font-semibold">Ketidakhadiran</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="border border-black px-3 py-1">Sakit</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ studentDetail.attendanceSummary?.sakit ?? 0 }} hari</td></tr>
                    <tr><td class="border border-black px-3 py-1">Izin</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ studentDetail.attendanceSummary?.izin ?? 0 }} hari</td></tr>
                    <tr><td class="border border-black px-3 py-1">Tanpa Keterangan</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ studentDetail.attendanceSummary?.alpa ?? 0 }} hari</td></tr>
                  </tbody>
                </table>

                <div class="flex flex-col gap-1.5 text-[11px]">
                  <div class="text-right">
                    <span class="font-semibold">Tempat, Tanggal rapor :</span>
                    <span> {{ studentDetail.administration?.endorsementPlace || settingsForm.endorsementPlace || '-' }}, {{ studentDetail.administration?.endorsementDate || settingsForm.endorsementDate || '-' }}</span>
                  </div>
                  <div class="border border-black rounded px-3 py-1.5 bg-white">
                    <span class="font-semibold block mb-0.5">Catatan Wali Kelas:</span>
                    <span>{{ studentDetail.homeroomNotes || '-' }}</span>
                  </div>
                  <div
                    v-if="settingsForm.raporMode === 'promotion' || studentDetail.promotionDecision"
                    class="border border-black rounded px-3 py-1.5 bg-slate-50"
                  >
                    <span class="font-semibold block mb-0.5">Keputusan :</span>
                    <span>{{ formatDecisionLabel(studentDetail) === '-' ? 'Belum ditetapkan oleh wali kelas.' : `Keputusan: ${formatDecisionLabel(studentDetail).toUpperCase()}.` }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Blok Tanda Tangan -->
            <div class="relative z-10 pt-8 text-[11px] flex flex-col gap-6 shrink-0">
              <div class="grid grid-cols-2 gap-8 text-center">
                <div class="flex flex-col items-center">
                  <p class="mb-14 leading-tight">
                    Mengetahui,<br />
                    Orang Tua/Wali Peserta Didik
                  </p>
                  <p class="font-medium underline">
                    {{ studentDetail.student?.parents?.fatherName || studentDetail.student?.parents?.motherName || studentDetail.student?.guardian?.name || '..........................' }}
                  </p>
                </div>
                <div class="flex flex-col items-center">
                  <p class="mb-14 leading-tight">Wali Kelas</p>
                  <p class="font-medium underline">{{ studentDetail.homeroomTeacher?.name || '-' }}</p>
                  <p class="text-[10px] font-mono">
                    NIP. {{ studentDetail.homeroomTeacher?.nip || '-' }}
                  </p>
                </div>
              </div>

              <div class="flex flex-col items-center text-center">
                <p class="mb-2 leading-tight">
                  Mengetahui,<br />
                  {{ studentDetail.administration?.principalTitle || settingsForm.principalTitle || 'Kepala Sekolah' }}
                </p>
                <img
                  v-if="studentDetail.administration?.principalSignature || settingsForm.principalSignature"
                  :src="normalizeMediaUrl(studentDetail.administration?.principalSignature || settingsForm.principalSignature)"
                  alt="Tanda tangan Kepala Sekolah"
                  class="h-12 object-contain mb-1 mix-blend-multiply"
                />
                <div v-else class="h-12"></div>
                <p class="font-medium underline">{{ studentDetail.administration?.principalName || settingsForm.principalName || '-' }}</p>
                <p class="text-[10px] font-mono">
                  NIP. {{ studentDetail.administration?.principalNip || settingsForm.principalNip || '-' }}
                </p>
              </div>
            </div>
          </section>
        </template>
      </div>
    </div>
    </Teleport>

    <div
      v-if="toastMessage"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-slate-900 text-white shadow-lg text-sm font-medium print:hidden"
    >
      {{ toastMessage }}
    </div>
  </div>
</template>

<style>
@media print {
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  body > *:not(.kepsek-print-portal-root) {
    display: none !important;
  }

  .kepsek-print-portal-root {
    position: static !important;
    inset: auto !important;
    background: transparent !important;
    padding: 0 !important;
    display: block !important;
  }
}
</style>
