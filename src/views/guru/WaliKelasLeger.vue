<template>
  <div class="flex flex-col gap-gutter-lg">
    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Rekap Nilai &amp; Leger{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Pantau status setoran nilai dari guru mata pelajaran untuk kelas perwalian Anda
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select v-model="semester" @change="loadData" class="rounded-lg border border-border bg-surface font-label text-label-sm py-2 px-3">
          <option value="ganjil">Semester Ganjil</option>
          <option value="genap">Semester Genap</option>
        </select>
        <button
          type="button"
          @click="loadData"
          class="px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer"
        >
          Muat Ulang
        </button>
      </div>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.</p>
    </div>

    <template v-else>
      <!-- Status Setoran Nilai Mapel -->
      <section class="bg-surface border border-border rounded-xl p-gutter-md md:p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Status Setoran Nilai Guru Mata Pelajaran</h2>
            <p class="font-body text-body-sm text-text-secondary">Data langsung dari `/report-cards/homeroom/submissions`.</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm">
            {{ submittedCount }} / {{ submissions.length }} Mapel
          </span>
        </div>

        <div v-if="loading" class="py-8 text-center text-body-sm text-text-secondary">Memuat status setoran nilai...</div>
        <div v-else-if="error" class="p-4 text-body-sm text-error">{{ error }}</div>
        <div v-else-if="submissions.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div
            v-for="(sub, idx) in submissions"
            :key="sub.subjectId || idx"
            class="p-3 rounded-lg border flex flex-col gap-1"
            :class="sub.submitted || sub.status === 'submitted' ? 'bg-surface-subtle border-border' : 'bg-warning-soft border-border'"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="font-label text-label-md text-text-primary truncate">{{ sub.subjectName || sub.subject?.name || '-' }}</span>
              <span
                class="px-2 py-0.5 rounded-full font-label text-label-sm shrink-0"
                :class="sub.submitted || sub.status === 'submitted' ? 'bg-success-soft text-on-success-soft' : 'bg-surface text-on-warning-soft'"
              >
                {{ sub.submitted || sub.status === 'submitted' ? 'Final' : 'Menunggu' }}
              </span>
            </div>
            <span class="font-body text-label-sm text-text-secondary truncate">
              {{ sub.teacherName || sub.teacher?.name || '-' }}
            </span>
          </div>
        </div>
        <div v-else class="py-8 text-center text-body-sm text-text-secondary bg-surface-subtle rounded-lg border border-dashed border-border">
          Belum ada status setoran nilai mapel untuk kelas ini.
        </div>
      </section>

      <!-- Tabel Rekap Nilai dari /grades -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Rekap Leger Nilai Siswa</h2>
            <p class="font-body text-body-sm text-text-secondary">Rata-rata nilai seluruh input yang tersedia di kelas ini.</p>
          </div>
          <span class="font-mono text-mono-sm text-text-secondary">{{ legerRows.length }} siswa</span>
        </div>

        <div v-if="legerRows.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Siswa</th>
                <th class="py-3 px-4 text-center">Jumlah Nilai</th>
                <th class="py-3 px-4 text-right">Rata-Rata</th>
                <th class="py-3 px-4 text-center">Predikat</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="row in legerRows" :key="row.id" class="hover:bg-surface-subtle/50">
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary">{{ row.nisn }}</td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">{{ row.name }}</td>
                <td class="py-3 px-4 text-center tabular-nums">{{ row.count }}</td>
                <td class="py-3 px-4 text-right font-headline text-title-md tabular-nums text-primary">
                  {{ row.avg !== null ? row.avg.toFixed(1).replace('.', ',') : '-' }}
                </td>
                <td class="py-3 px-4 text-center">
                  <span class="px-2.5 py-0.5 rounded-full font-label text-label-sm" :class="row.badgeClass">
                    {{ row.predicate }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center text-body-sm text-text-secondary">
          Belum ada data nilai untuk kelas dan semester ini.
        </div>
      </section>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue'
import { getHomeroomSubmissions } from '../../services/api/eRapor'
import { getGrades } from '../../services/api/grade'

const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const semester = ref('ganjil')
const submissions = ref([])
const grades = ref([])
const loading = ref(true)
const error = ref('')

const submittedCount = computed(
  () => submissions.value.filter((s) => s.submitted || s.status === 'submitted').length
)

const legerRows = computed(() => {
  const map = new Map()
  for (const g of grades.value) {
    if (homeroomClass.value?.id && (g.class?.id || g.classId) && (g.class?.id || g.classId) !== homeroomClass.value.id) {
      continue
    }
    const sid = g.studentId || g.student?.id
    if (!sid) continue
    if (!map.has(sid)) {
      map.set(sid, {
        id: sid,
        nisn: g.student?.nisn || '-',
        name: g.student?.name || '-',
        sum: 0,
        count: 0,
      })
    }
    const score = Number(g.score)
    if (!Number.isNaN(score)) {
      const e = map.get(sid)
      e.sum += score
      e.count += 1
    }
  }
  return [...map.values()]
    .map((e) => {
      const avg = e.count > 0 ? e.sum / e.count : null
      return {
        ...e,
        avg,
        predicate: avg === null ? '-' : avg >= 88 ? 'A' : avg >= 78 ? 'B' : avg >= 75 ? 'C' : 'D',
        badgeClass:
          avg === null
            ? 'bg-surface-subtle text-on-surface-subtle'
            : avg >= 88
              ? 'bg-success-soft text-on-success-soft'
              : avg >= 75
                ? 'bg-primary-soft text-on-primary-soft'
                : 'bg-warning-soft text-on-warning-soft',
      }
    })
    .sort((a, b) => (b.avg ?? 0) - (a.avg ?? 0))
})

async function loadData() {
  const classId = homeroomClass.value?.id
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const params = { classId, semester: semester.value }
    if (ctx.activeAcademicYear.value?.id) params.academicYearId = ctx.activeAcademicYear.value.id

    const [subRes, grRes] = await Promise.allSettled([
      getHomeroomSubmissions(params),
      getGrades({ semester: semester.value, academicYearId: ctx.activeAcademicYear.value?.id }),
    ])

    if (subRes.status === 'fulfilled') {
      const data = subRes.value?.data || subRes.value
      submissions.value = Array.isArray(data) ? data : data?.submissions || data?.subjects || []
    } else {
      error.value = subRes.reason?.message || 'Gagal memuat status setoran nilai.'
    }
    if (grRes.status === 'fulfilled') {
      grades.value = Array.isArray(grRes.value) ? grRes.value : grRes.value?.data || []
    }
  } finally {
    loading.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  (id) => {
    if (ctx.activeAcademicYear.value?.activeSemester) {
      semester.value = ctx.activeAcademicYear.value.activeSemester
    }
    loadData(id)
  },
  { immediate: true }
)
</script>
