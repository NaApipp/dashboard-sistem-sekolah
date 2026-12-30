<template>
  <div class="flex flex-col gap-gutter-lg">
    <div>
      <h1 class="font-headline text-headline-md text-text-primary">
        Catatan Wali Kelas{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
      </h1>
      <p class="font-body text-body-sm text-text-secondary">
        Simpan catatan wali kelas &amp; keputusan kenaikan langsung ke E-Rapor (`POST /report-cards/homeroom/validate`)
      </p>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.</p>
    </div>

    <template v-else>
      <section class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-4">
        <div class="pb-3 border-b border-border">
          <h2 class="font-headline text-title-lg text-text-primary">Simpan Catatan E-Rapor Siswa</h2>
          <p class="font-body text-body-sm text-text-secondary">Catatan akan tersimpan pada E-Rapor siswa untuk semester aktif.</p>
        </div>

        <form @submit.prevent="saveNote" class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Siswa</span>
            <select v-model="form.studentId" required class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
              <option value="">Pilih siswa...</option>
              <option v-for="s in students" :key="s.id" :value="s.id">{{ s.name }} ({{ s.nisn }})</option>
            </select>
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Semester</span>
            <select v-model="semester" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
              <option value="ganjil">Ganjil</option>
              <option value="genap">Genap</option>
            </select>
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Keputusan Kenaikan (Opsional)</span>
            <select v-model="form.promotionDecision" class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3">
              <option value="">— Tanpa Keputusan —</option>
              <option value="naik_kelas">Naik Kelas</option>
              <option value="tinggal_kelas">Tinggal Kelas</option>
              <option value="lulus">Lulus</option>
              <option value="tidak_lulus">Tidak Lulus</option>
            </select>
          </label>
          <label class="md:col-span-3 flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Catatan Wali Kelas</span>
            <textarea v-model="form.homeroomNotes" rows="3" maxlength="1000" required placeholder="Tuliskan catatan perkembangan, apresiasi, atau pembinaan siswa..." class="rounded-lg border border-border bg-background font-body text-body-sm py-2 px-3"></textarea>
          </label>
          <div class="md:col-span-3 flex justify-end">
            <button
              type="submit"
              :disabled="saving || !form.studentId"
              class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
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
          <article v-for="rc in savedNotes" :key="rc.id" class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm capitalize">
                {{ rc.semester || '-' }}
              </span>
              <span v-if="rc.promotionDecision" class="font-mono text-mono-sm text-success">
                {{ formatPromotion(rc.promotionDecision) }}
              </span>
            </div>
            <h3 class="font-headline text-title-md text-text-primary">{{ rc.student?.name || '-' }}</h3>
            <p class="font-body text-body-sm text-text-secondary">{{ rc.homeroomNotes }}</p>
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
import { ref, reactive, computed, inject, watch } from 'vue'
import { PlusCircle } from 'lucide-vue-next'
import { getTeacherClassStudents } from '../../services/api/guru'
import { getReportCards, validateHomeroomReportCards } from '../../services/api/eRapor'

const ui = inject('guruUI')
const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const semester = ref('ganjil')
const students = ref([])
const reportCards = ref([])
const loading = ref(true)
const saving = ref(false)

const form = reactive({
  studentId: '',
  homeroomNotes: '',
  promotionDecision: '',
})

const savedNotes = computed(() =>
  reportCards.value.filter((r) => !!(r.homeroomNotes && r.homeroomNotes.trim()))
)

function formatPromotion(d) {
  const map = { naik_kelas: 'Naik Kelas', tinggal_kelas: 'Tinggal Kelas', lulus: 'Lulus', tidak_lulus: 'Tidak Lulus' }
  return map[d] || d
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
    if (stRes.status === 'fulfilled') {
      const list = Array.isArray(stRes.value) ? stRes.value : stRes.value?.data || []
      students.value = list.map((s) => ({
        id: s.id || s.studentId || s.student?.id,
        nisn: s.nisn || s.student?.nisn || '-',
        name: s.name || s.student?.name || '-',
      }))
      if (students.value.length > 0 && !form.studentId) form.studentId = students.value[0].id
    }
    if (rcRes.status === 'fulfilled') {
      reportCards.value = Array.isArray(rcRes.value) ? rcRes.value : rcRes.value?.data || []
    }
  } finally {
    loading.value = false
  }
}

async function saveNote() {
  if (!homeroomClass.value?.id || !form.studentId || !form.homeroomNotes.trim()) return
  saving.value = true
  try {
    const noteItem = {
      studentId: form.studentId,
      homeroomNotes: form.homeroomNotes.trim(),
    }
    if (form.promotionDecision) noteItem.promotionDecision = form.promotionDecision

    await validateHomeroomReportCards({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
      studentNotes: [noteItem],
    })
    form.homeroomNotes = ''
    ui.showToast('Catatan wali kelas berhasil disimpan ke E-Rapor.')
    await loadData(homeroomClass.value.id)
  } catch (err) {
    ui.showToast(err.message || 'Gagal menyimpan catatan wali kelas.')
  } finally {
    saving.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  (id) => {
    if (ctx.activeAcademicYear.value?.activeSemester) semester.value = ctx.activeAcademicYear.value.activeSemester
    loadData(id)
  },
  { immediate: true }
)
</script>
