<template>
  <div class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Catatan Wali Kelas{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Simpan catatan perkembangan siswa ke E-Rapor sesuai mode aktif dari Tata Usaha.
        </p>
      </div>
      <span
        class="px-3 py-1 rounded-full font-label text-label-sm shrink-0"
        :class="activeReportMode === 'promotion' ? 'bg-warning-soft text-on-warning-soft' : 'bg-primary-soft text-on-primary-soft'"
      >
        Mode: {{ activeReportMode === 'promotion' ? 'Rapor Kenaikan Kelas' : 'Rapor Semesteran' }}
      </span>
    </div>

    <!-- Conflict / Mode Change Notice -->
    <div
      v-if="conflictMessage"
      role="alert"
      class="p-4 rounded-xl border border-warning/40 bg-warning-soft/70 text-on-warning-soft flex flex-wrap items-center justify-between gap-3"
    >
      <p class="font-body text-body-sm">{{ conflictMessage }}</p>
      <button
        type="button"
        @click="syncActiveMode"
        class="px-3 py-1.5 rounded-md bg-surface border border-warning/30 text-on-warning-soft font-label text-label-sm cursor-pointer"
      >
        Muat Ulang Mode
      </button>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.</p>
    </div>

    <template v-else>
      <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
        <div class="pb-3 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Simpan Catatan E-Rapor Siswa</h2>
            <p class="font-body text-body-sm text-text-secondary">
              <template v-if="activeReportMode === 'promotion'">
                Mode kenaikan kelas aktif — silakan simpan catatan wali kelas terlebih dahulu (keputusan kenaikan diatur di menu E-Rapor).
              </template>
              <template v-else>
                Mode semesteran aktif — fokus pada catatan wali kelas; opsi keputusan kenaikan/kelulusan disembunyikan.
              </template>
            </p>
          </div>
          <span v-if="modeMessage" class="font-body text-label-sm text-text-secondary">
            {{ modeMessage }}
          </span>
        </div>

        <!-- Lock Notice for Selected Student -->
        <div
          v-if="selectedStudentLocked"
          role="status"
          class="px-3.5 py-2.5 rounded-lg border border-warning/40 bg-warning-soft/60 text-on-warning-soft font-body text-body-sm"
        >
          E-Rapor siswa ini berstatus <strong>{{ formatStatus(selectedReportCard?.status) }}</strong> (sudah terkunci), sehingga catatan tidak dapat diubah lagi. Pilih siswa berstatus <strong>Divalidasi</strong>.
        </div>

        <form @submit.prevent="saveNote" class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label class="md:col-span-2 flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Siswa</span>
            <select v-model="form.studentId" required class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
              <option value="">Pilih siswa...</option>
              <option v-for="s in students" :key="s.id" :value="s.id">
                {{ s.name }} ({{ s.nisn }}){{ studentStatusSuffix(s.id) }}
              </option>
            </select>
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Semester</span>
            <select v-model="semester" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
              <option value="ganjil">Ganjil</option>
              <option value="genap">Genap</option>
            </select>
          </label>

          <!-- Promotion fields temporarily hidden -->
          <!-- <label v-if="activeReportMode === 'promotion'" class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">
              Keputusan Kenaikan / Kelulusan <span class="text-error">*</span>
            </span>
            <select
              v-model="form.promotionDecision"
              required
              class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"
            >
              <option value="">— Pilih Keputusan —</option>
              <option value="naik_kelas">Naik Kelas</option>
              <option value="tinggal_kelas">Tinggal Kelas</option>
              <option value="lulus">Lulus</option>
              <option value="tidak_lulus">Tidak Lulus</option>
            </select>
          </label> -->

          <label class="md:col-span-3 flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Catatan Wali Kelas</span>
            <textarea
              v-model="form.homeroomNotes"
              :disabled="selectedStudentLocked"
              rows="3"
              maxlength="1000"
              required
              placeholder="Tuliskan catatan perkembangan, apresiasi, atau pembinaan siswa..."
              class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3 disabled:opacity-60 disabled:cursor-not-allowed"
            ></textarea>
          </label>

          <div v-if="saveError" class="md:col-span-3 px-3.5 py-2.5 rounded-lg border border-error/30 bg-red-50 text-error font-body text-body-sm">
            {{ saveError }}
          </div>

          <div class="md:col-span-3 flex justify-end">
            <button
              type="submit"
              :disabled="!canSubmit"
              class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlusCircle class="w-4 h-4" />
              <span>{{ saving ? 'Menyimpan...' : 'Simpan Catatan ke E-Rapor' }}</span>
            </button>
          </div>
        </form>
      </section>

      <section class="flex flex-col gap-3">
        <div class="flex items-center justify-between">
          <h2 class="font-headline text-title-lg text-text-primary">Catatan Tersimpan di E-Rapor</h2>
          <span class="font-mono text-mono-sm text-text-secondary">{{ savedNotes.length }} Catatan</span>
        </div>

        <div v-if="loading" class="p-10 text-center bg-surface rounded-xl border border-border text-body-sm text-text-secondary">
          Memuat catatan...
        </div>
        <div v-else-if="savedNotes.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article
            v-for="rc in savedNotes"
            :key="rc.id"
            class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm capitalize">
                  {{ rc.semester || '-' }}
                </span>
                <span
                  v-if="rc.status"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                  :class="statusBadge(rc.status)"
                >
                  {{ formatStatus(rc.status) }}
                </span>
              </div>
              <span v-if="activeReportMode === 'promotion' && rc.promotionDecision" class="font-mono text-mono-sm text-success">
                {{ formatPromotion(rc.promotionDecision) }}
              </span>
            </div>
            <h3 class="font-headline text-title-md text-text-primary">{{ rc.student?.name || '-' }}</h3>
            <p class="font-body text-body-sm text-text-secondary whitespace-pre-line">{{ rc.homeroomNotes }}</p>
          </article>
        </div>
        <div v-else class="p-10 text-center bg-surface rounded-xl border border-dashed border-border text-body-sm text-text-secondary">
          Belum ada catatan wali kelas yang tersimpan pada E-Rapor.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch, onMounted } from 'vue'
import { PlusCircle } from 'lucide-vue-next'
import { getTeacherClassStudents } from '../../services/api/guru'
import {
  getReportCards,
  getReportCardMode,
  getReportCardSettings,
  validateHomeroomReportCards,
  readCachedReportMode,
  writeCachedReportMode,
  normalizeReportMode,
} from '../../services/api/eRapor'

const ui = inject('guruUI')
const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const activeReportMode = ref(readCachedReportMode() || 'semester')
const modeMessage = ref('')
const conflictMessage = ref('')

const semester = ref('ganjil')
const students = ref([])
const reportCards = ref([])
const loading = ref(true)
const saving = ref(false)
const saveError = ref('')

const form = reactive({
  studentId: '',
  homeroomNotes: '',
  promotionDecision: '',
  targetClass: '',
})

function findReportCardFor(studentId, sem = semester.value) {
  if (!studentId) return null
  return (
    reportCards.value.find(
      (rc) =>
        String(rc.student?.id || rc.studentId) === String(studentId) &&
        (!rc.semester || String(rc.semester).toLowerCase() === String(sem).toLowerCase())
    ) || null
  )
}

const selectedReportCard = computed(() => findReportCardFor(form.studentId, semester.value))

const selectedStudentLocked = computed(() => {
  const st = selectedReportCard.value?.status
  return st === 'forwarded_to_tu' || st === 'published'
})

function studentStatusSuffix(studentId) {
  const rc = findReportCardFor(studentId, semester.value)
  if (!rc?.status) return ''
  if (rc.status === 'published') return ' — Terkunci (Diterbitkan)'
  if (rc.status === 'forwarded_to_tu') return ' — Terkunci (Diteruskan ke TU)'
  return ' — Divalidasi'
}

const canSubmit = computed(() => {
  return (
    !saving.value &&
    !selectedStudentLocked.value &&
    Boolean(form.studentId) &&
    Boolean(form.homeroomNotes.trim())
  )
})

const savedNotes = computed(() =>
  reportCards.value.filter((r) => !!(r.homeroomNotes && r.homeroomNotes.trim()))
)

function formatStatus(st) {
  if (st === 'published') return 'Diterbitkan'
  if (st === 'forwarded_to_tu') return 'Diteruskan ke TU'
  if (st === 'validated') return 'Divalidasi'
  return st || '-'
}

function statusBadge(st) {
  if (st === 'published') return 'bg-success-soft text-on-success-soft'
  if (st === 'forwarded_to_tu') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

function formatPromotion(d) {
  const map = { naik_kelas: 'Naik Kelas', tinggal_kelas: 'Tinggal Kelas', lulus: 'Lulus', tidak_lulus: 'Tidak Lulus' }
  return map[d] || d
}

watch(
  [() => form.studentId, semester],
  () => {
    saveError.value = ''
    const rc = selectedReportCard.value
    form.homeroomNotes = rc?.homeroomNotes || ''
  }
)

async function syncActiveMode() {
  conflictMessage.value = ''
  try {
    const res = await getReportCardMode()
    const data = res?.data || res
    const serverMode = normalizeReportMode(data?.reportMode || data?.activeReportMode)
    if (serverMode) {
      activeReportMode.value = serverMode
      writeCachedReportMode(serverMode)
    }
    modeMessage.value = data?.message || ''
  } catch {
    try {
      const setRes = await getReportCardSettings()
      const setData = setRes?.data || setRes
      const fromSettings = normalizeReportMode(setData?.raporMode)
      if (fromSettings) {
        activeReportMode.value = fromSettings
        writeCachedReportMode(fromSettings)
      }
    } catch {
      const cached = readCachedReportMode()
      if (cached) activeReportMode.value = cached
    }
  }
  if (activeReportMode.value === 'semester') {
    form.promotionDecision = ''
    form.targetClass = ''
  }
}

async function loadData(classId) {
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  try {
    const [stRes, rcRes] = await Promise.allSettled([
      getTeacherClassStudents(classId),
      getReportCards({ classId, limit: 100 }),
    ])
    if (rcRes.status === 'fulfilled') {
      reportCards.value = Array.isArray(rcRes.value) ? rcRes.value : rcRes.value?.data || []
    }
    if (stRes.status === 'fulfilled') {
      const list = Array.isArray(stRes.value) ? stRes.value : stRes.value?.data || []
      students.value = list.map((s) => ({
        id: s.id || s.studentId || s.student?.id,
        nisn: s.nisn || s.student?.nisn || '-',
        name: s.name || s.student?.name || '-',
      }))
      if (students.value.length > 0 && !form.studentId) {
        const firstUnlocked = students.value.find((s) => {
          const rc = findReportCardFor(s.id, semester.value)
          return rc?.status !== 'forwarded_to_tu' && rc?.status !== 'published'
        })
        form.studentId = (firstUnlocked || students.value[0]).id
      }
    }
  } finally {
    loading.value = false
  }
}

async function saveNote() {
  if (!canSubmit.value || !homeroomClass.value?.id) return
  saving.value = true
  conflictMessage.value = ''
  saveError.value = ''
  try {
    const noteItem = {
      studentId: form.studentId,
      homeroomNotes: form.homeroomNotes.trim(),
    }
    if (activeReportMode.value === 'promotion' && form.promotionDecision) {
      noteItem.promotionDecision = form.promotionDecision
    }

    await validateHomeroomReportCards({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
      studentNotes: [noteItem],
    })
    ui.showToast('Catatan wali kelas berhasil disimpan ke E-Rapor.')
    await loadData(homeroomClass.value.id)
  } catch (err) {
    const msg = err?.message || 'Gagal menyimpan catatan wali kelas.'
    saveError.value = msg
    if (err?.status === 409 || err?.status === 422) {
      conflictMessage.value = msg
      await syncActiveMode()
    }
    ui.showToast(msg)
    } finally {
    saving.value = false
  }
}

onMounted(syncActiveMode)

watch(
  () => homeroomClass.value?.id,
  (id) => {
    if (ctx.activeAcademicYear.value?.activeSemester) semester.value = ctx.activeAcademicYear.value.activeSemester
    loadData(id)
  },
  { immediate: true }
)
</script>
