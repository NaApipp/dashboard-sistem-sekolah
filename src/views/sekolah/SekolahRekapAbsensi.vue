<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Rekapitulasi Absensi Sekolah</h1>
        <p class="font-body text-body-md text-text-secondary">
          Pantau kehadiran harian siswa di seluruh rombel secara real-time.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
        <button
          type="button"
          :disabled="loading"
          @click="saveToArchive"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-md cursor-pointer transition-colors disabled:opacity-50"
        >
          <Archive class="w-4 h-4" aria-hidden="true" />
          <span>Arsipkan Rekap</span>
        </button>
        <button
          type="button"
          :disabled="classRows.length === 0"
          @click="exportCsv"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md cursor-pointer transition-colors disabled:opacity-50"
        >
          <Download class="w-4 h-4" aria-hidden="true" />
          <span>Ekspor Rekap CSV</span>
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

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Kehadiran Siswa</span>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ kpi.rate }}</p>
        <span class="font-label text-label-sm text-success">{{ kpi.hadir }} Hadir dari {{ kpi.total }} catatan</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Sakit / Izin Terkonfirmasi</span>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ kpi.sakit + kpi.izin }}</p>
        <span class="font-body text-body-sm text-text-secondary">{{ kpi.sakit }} Sakit • {{ kpi.izin }} Izin</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Tanpa Keterangan (Alpa)</span>
        <p class="font-headline text-headline-md text-error mt-1">{{ kpi.alpa }}</p>
        <span class="font-body text-body-sm text-text-secondary">Perlu tindak lanjut wali kelas</span>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Kelas Sudah Absen</span>
        <p class="font-headline text-headline-md text-text-primary mt-1">{{ kpi.recordedClasses }} / {{ kpi.totalClasses }}</p>
        <span class="font-label text-label-sm text-primary">{{ selectedDate }}</span>
      </article>
    </div>

    <!-- Table per Class -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="p-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
        <h2 class="font-headline text-title-lg text-text-primary">Status Absensi per Kelas</h2>
        <div class="flex items-center gap-2">
          <input
            v-model="selectedDate"
            type="date"
            aria-label="Tanggal Rekap Absensi"
            class="rounded-md border-border text-body-sm"
          >
          <button
            type="button"
            :disabled="loading"
            @click="loadAttendanceData"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer disabled:opacity-50"
          >
            <RefreshCw class="w-3.5 h-3.5" :class="{ 'animate-spin': loading }" />
            <span>Muat</span>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas / Rombel</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Hadir</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Sakit / Izin</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Alpa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Input</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="loading && classRows.length === 0">
              <td colspan="7" class="px-4 py-6 text-center text-text-secondary">Memuat data absensi...</td>
            </tr>
            <tr v-else-if="classRows.length === 0">
              <td colspan="7" class="px-4 py-6 text-center text-text-secondary">Belum ada data kelas.</td>
            </tr>
            <tr v-for="row in classRows" :key="row.id" class="hover:bg-surface-subtle/40 transition-colors">
              <td class="px-4 py-3 font-medium text-text-primary whitespace-nowrap">{{ row.kelas }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ row.waliKelas }}</td>
              <td class="px-4 py-3 tabular-nums whitespace-nowrap">{{ row.hadir }} / {{ row.total }}</td>
              <td class="px-4 py-3 tabular-nums">{{ row.sakitIzin }}</td>
              <td class="px-4 py-3 tabular-nums" :class="row.alpa > 0 ? 'text-error font-medium' : ''">
                {{ row.alpa }}
              </td>
              <td class="px-4 py-3 whitespace-nowrap">
                <span
                  :class="row.total > 0
                    ? (row.alpa === 0 ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft')
                    : 'bg-surface-subtle text-text-secondary'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="openClassDetail(row)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Lihat Detail
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Modal: Daftar Absensi Per Kelas -->
    <div
      v-if="selectedClassModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      @click.self="selectedClassModal = null"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-4xl w-full p-gutter-lg flex flex-col gap-gutter-md max-h-[85vh]">
        <div class="flex items-start justify-between gap-3 border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Daftar Absensi: {{ selectedClassModal.kelas }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Tanggal: {{ selectedDate }} • Wali Kelas: {{ selectedClassModal.waliKelas }}
            </p>
          </div>
          <button
            type="button"
            class="p-1 text-text-secondary cursor-pointer"
            aria-label="Tutup modal"
            @click="selectedClassModal = null"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="overflow-auto border border-border rounded-xl flex-1">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead class="sticky top-0 bg-surface-subtle border-b border-border">
              <tr>
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle w-12 text-center">No</th>
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">NISN</th>
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle">Nama Siswa</th>
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle text-center">Koreksi Status (H/S/I/A)</th>
                <th class="px-3 py-2.5 font-label text-label-sm text-on-surface-subtle text-center">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-if="detailLoading">
                <td colspan="5" class="px-4 py-8 text-center text-text-secondary">Memuat daftar siswa...</td>
              </tr>
              <tr v-else-if="detailRows.length === 0">
                <td colspan="5" class="px-4 py-8 text-center text-text-secondary">Belum ada siswa terdaftar di kelas ini.</td>
              </tr>
              <tr v-for="(item, idx) in detailRows" :key="item.studentId" class="hover:bg-surface-subtle/40">
                <td class="px-3 py-2 text-center text-text-secondary tabular-nums">{{ idx + 1 }}</td>
                <td class="px-3 py-2 font-mono text-mono-sm whitespace-nowrap">{{ item.nisn }}</td>
                <td class="px-3 py-2 font-medium text-text-primary">{{ item.name }}</td>
                <td class="px-3 py-2 text-center">
                  <div class="flex items-center justify-center gap-1">
                    <button
                      v-for="opt in statusOptions"
                      :key="opt.code"
                      type="button"
                      :disabled="detailSaving"
                      :aria-label="`Set ${item.name} menjadi ${opt.label}`"
                      class="w-6 h-6 rounded-md border font-label text-label-sm cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      :class="item.status === opt.code ? opt.activeClass : 'border-border bg-surface text-text-secondary hover:bg-surface-subtle'"
                      @click="item.status = opt.code"
                    >
                      {{ opt.short }}
                    </button>
                  </div>
                </td>
                <td class="px-3 py-2 text-center whitespace-nowrap">
                  <span
                    class="px-2 py-0.5 rounded-full font-label text-label-sm"
                    :class="statusBadgeClass(item.status)"
                  >
                    {{ statusLabel(item.status) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex items-center justify-between gap-2 pt-2 border-t border-border">
          <p class="font-body text-body-sm text-text-secondary">
            {{ changeCount > 0 ? `${changeCount} status diubah — koreksi via PATCH /attendances/{id}` : 'Pilih H/S/I/A untuk mengoreksi status absensi.' }}
          </p>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="px-4 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer hover:bg-surface-subtle"
              @click="selectedClassModal = null"
            >
              Tutup
            </button>
            <button
              type="button"
              :disabled="detailSaving || changeCount === 0"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              @click="saveDetailChanges"
            >
              {{ detailSaving ? 'Menyimpan...' : 'Simpan Perubahan' }}
            </button>
          </div>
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
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { Download, Archive, RefreshCw, CheckCircle2, X } from 'lucide-vue-next'
import { httpList, getActiveSchoolSlug } from '../../services/http'
import { getKelasList, getClassStudents } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'
import { exportAttendances, updateAttendance, createAttendance } from '../../services/api/attendance'

const todayJakarta = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date())

const selectedDate = ref(todayJakarta())
const loading = ref(false)
const errorMessage = ref('')

const classes = ref([])
const teachers = ref([])
const attendances = ref([])

const selectedClassModal = ref(null)
const detailLoading = ref(false)
const detailSaving = ref(false)
const detailRows = ref([])

const statusOptions = [
  { code: 'hadir', label: 'Hadir', short: 'H', activeClass: 'bg-success-soft text-on-success-soft border-success' },
  { code: 'sakit', label: 'Sakit', short: 'S', activeClass: 'bg-warning-soft text-on-warning-soft border-warning' },
  { code: 'izin', label: 'Izin', short: 'I', activeClass: 'bg-primary-soft text-on-primary-soft border-primary' },
  { code: 'alpa', label: 'Alpa', short: 'A', activeClass: 'bg-error/10 text-error border-error' },
]

const statusLabel = (st) => {
  const map = { hadir: 'Hadir', sakit: 'Sakit', izin: 'Izin', alpa: 'Alpa' }
  return map[st] || 'Belum Diinput'
}

const statusBadgeClass = (st) => {
  if (st === 'hadir') return 'bg-success-soft text-on-success-soft'
  if (st === 'sakit' || st === 'izin') return 'bg-warning-soft text-on-warning-soft'
  if (st === 'alpa') return 'bg-error/10 text-error'
  return 'bg-surface-subtle text-text-secondary'
}

async function openClassDetail(row) {
  selectedClassModal.value = row
  detailLoading.value = true
  detailRows.value = []
  try {
    const stuRes = await getClassStudents(row.id, { page: 1, limit: 100 })
    const students = extractList(stuRes)
    const attByStudent = new Map(
      attendances.value
        .filter((a) => String(a.classId || a.class?.id || '') === row.id)
        .map((a) => [String(a.studentId || a.student?.id || ''), a.status])
    )
    detailRows.value = students.map((s) => {
      const sid = getId(s)
      return {
        studentId: sid,
        nisn: s.nisn || '-',
        name: s.name || s.fullName || 'Siswa',
        status: attByStudent.get(sid) || '',
      }
    })
  } catch (err) {
    showToast(err?.message || 'Gagal memuat daftar absensi kelas.')
  } finally {
    detailLoading.value = false
  }
}

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2800)
}

const extractList = (res) => (Array.isArray(res) ? res : (res?.data || res?.items || []))
const getId = (item) => String(item?.id ?? item?._id ?? '')

const classRows = computed(() => {
  const teacherMap = new Map(teachers.value.map((t) => [getId(t), t.name || '-']))
  return classes.value.map((cls) => {
    const cid = getId(cls)
    const records = attendances.value.filter(
      (a) => String(a.classId || a.class?.id || '') === cid
    )
    const hadir = records.filter((r) => r.status === 'hadir').length
    const sakit = records.filter((r) => r.status === 'sakit').length
    const izin = records.filter((r) => r.status === 'izin').length
    const alpa = records.filter((r) => r.status === 'alpa').length
    const total = records.length
    const waliId = String(cls.homeroomTeacherId || cls.homeroomTeacher?.id || '')
    const waliKelas = cls.homeroomTeacher?.name || teacherMap.get(waliId) || '-'

    let status = 'Belum Diinput'
    if (total > 0) status = alpa > 0 ? 'Perlu Konfirmasi' : 'Lengkap'

    return {
      id: cid,
      kelas: cls.name || 'Kelas',
      waliKelas,
      hadir,
      sakit,
      izin,
      sakitIzin: sakit + izin,
      alpa,
      total,
      status,
    }
  })
})

const kpi = computed(() => {
  const hadir = attendances.value.filter((r) => r.status === 'hadir').length
  const sakit = attendances.value.filter((r) => r.status === 'sakit').length
  const izin = attendances.value.filter((r) => r.status === 'izin').length
  const alpa = attendances.value.filter((r) => r.status === 'alpa').length
  const total = attendances.value.length
  const rate = total > 0 ? `${Math.round((hadir / total) * 1000) / 10}%` : '-'
  const recordedClasses = classRows.value.filter((r) => r.total > 0).length
  return { hadir, sakit, izin, alpa, total, rate, recordedClasses, totalClasses: classRows.value.length }
})

async function loadAttendanceData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [clsRes, guruRes, attRes] = await Promise.all([
      getKelasList({ page: 1, limit: 100 }),
      getGuruList({ page: 1, limit: 100 }),
      httpList('/attendances', { page: 1, limit: 100, date: selectedDate.value }),
    ])

    classes.value = extractList(clsRes)
    teachers.value = extractList(guruRes)
    const items = extractList(attRes)
    const total = attRes?.meta?.total ?? items.length
    const all = [...items]

    if (total > 100) {
      const pages = Math.min(Math.ceil(total / 100), 10)
      for (let p = 2; p <= pages; p++) {
        const nextRes = await httpList('/attendances', { page: p, limit: 100, date: selectedDate.value })
        all.push(...extractList(nextRes))
      }
    }
    attendances.value = all
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data absensi.'
    attendances.value = []
  } finally {
    loading.value = false
  }
}

const exportCsv = async () => {
  try {
    const blob = await exportAttendances({ date: selectedDate.value })
    if (blob instanceof Blob) {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Rekap_Absensi_${selectedDate.value}.xlsx`
      link.click()
      URL.revokeObjectURL(url)
      showToast(`Rekap_Absensi_${selectedDate.value}.xlsx berhasil diunduh dari server.`)
      return
    }
  } catch {
    // Endpoint GET /attendances/export belum tersedia di BE; fallback ekspor CSV lokal
  }

  const header = ['Tanggal', 'Kelas', 'Wali Kelas', 'Hadir', 'Sakit', 'Izin', 'Alpa', 'Total Catatan', 'Status']
  const lines = [
    header.join(','),
    ...classRows.value.map((r) =>
      [selectedDate.value, `"${r.kelas}"`, `"${r.waliKelas}"`, r.hadir, r.sakit, r.izin, r.alpa, r.total, `"${r.status}"`].join(',')
    ),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `Rekap_Absensi_${selectedDate.value}.csv`
  link.click()
  URL.revokeObjectURL(url)
  showToast(`Rekap_Absensi_${selectedDate.value}.csv berhasil diunduh.`)
}

const saveToArchive = () => {
  const slug = getActiveSchoolSlug()
  const key = `sims_archive_absensi_${slug}`
  try {
    const existing = JSON.parse(localStorage.getItem(key) || '[]')
    const entry = {
      id: `absensi-${selectedDate.value}`,
      category: 'absensi',
      categoryLabel: 'Absensi',
      code: `ABS-${selectedDate.value}`,
      title: `Rekap Absensi ${selectedDate.value} (${kpi.value.hadir}/${kpi.value.total} Hadir, ${kpi.value.alpa} Alpa)`,
      date: selectedDate.value,
      status: kpi.value.total > 0 ? 'Tersimpan' : 'Kosong',
    }
    const filtered = Array.isArray(existing) ? existing.filter((e) => e.id !== entry.id) : []
    filtered.unshift(entry)
    localStorage.setItem(key, JSON.stringify(filtered))
    showToast(`Rekap absensi ${selectedDate.value} masuk ke Arsip Dokumen.`)
  } catch {
    showToast('Gagal menyimpan rekap ke Arsip Dokumen.')
  }
}

watch(selectedDate, loadAttendanceData)

onMounted(loadAttendanceData)

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
