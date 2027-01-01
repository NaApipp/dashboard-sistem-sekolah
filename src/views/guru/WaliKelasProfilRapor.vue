<template>
  <div class="flex flex-col gap-5">
    <!-- Baris Judul & Cetak Massal (Hidden when printing) -->
    <section class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
      <div class="flex items-start gap-3 min-w-0">
        <router-link :to="tenantPath('/guru/walikelas/e-rapor')"
          class="mt-0.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface hover:bg-surface-subtle border border-border font-label text-label-sm text-text-primary shrink-0">
          <ArrowLeft class="w-4 h-4" />
          <span>E-Rapor</span>
        </router-link>
        <div class="min-w-0">
          <h1 class="font-headline text-headline-md text-text-primary">
            Profil Rapor Standar Indonesia{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
          </h1>
          <p class="font-body text-body-sm text-text-secondary">
            Kelola data identitas halaman depan rapor siswa (NISN, TTL, agama, orang tua/wali, sekolah asal) sebelum
            dicetak.
          </p>
        </div>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2.5 shrink-0">
        <button type="button" :disabled="students.length === 0" @click="printMass"
          class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 disabled:opacity-50 text-on-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5 shadow-sm transition-colors">
          <Printer class="w-4 h-4 shrink-0" />
          <span>Cetak Massal Profil Rapor</span>
        </button>
      </div>
    </section>

    <div v-if="!ctx.contextLoading.value && !homeroomClass"
      class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center print:hidden">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">
        Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.
      </p>
    </div>

    <template v-else>
      <!-- 4 KPI Ringkasan Profil Rapor -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md print:hidden">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Total Siswa</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ students.length }}</span>
          <span class="font-body text-label-sm text-text-secondary">Kelas {{ homeroomClass?.name || '-' }}</span>
        </article>
        <article class="bg-success-soft/70 border border-emerald-200 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-success-soft">Profil Lengkap</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ completeCount }}</span>
          <span class="font-body text-label-sm text-on-success-soft">Sesuai data Dapodik</span>
        </article>
        <article class="bg-warning-soft/70 border border-amber-200 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-warning-soft">Perlu Dilengkapi</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ incompleteCount }}</span>
          <span class="font-body text-label-sm text-on-warning-soft">Cek pas foto, orang tua / alamat</span>
        </article>
        <article class="bg-primary-soft/60 border border-primary/20 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-primary-soft">Siap Cetak</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ completeCount }}</span>
          <span class="font-body text-label-sm text-on-primary-soft">Format halaman depan A4</span>
        </article>
      </section>

      <!-- Tabel Data Siswa Profil Rapor -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden print:hidden">
        <div
          class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Data Identitas Peserta Didik (Profil Rapor)</h2>
            <p class="font-body text-body-sm text-text-secondary">
              Gunakan aksi Detail untuk melihat lembar profil standar, Edit untuk memperbarui data, atau Cetak untuk
              mencetak per siswa.
            </p>
          </div>
          <div class="relative w-full sm:w-64 shrink-0">
            <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input v-model="searchQuery" type="search" placeholder="Cari nama atau NISN..."
              class="w-full pl-9 pr-3 py-1.5 rounded-lg border border-border bg-background font-body text-body-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-primary" />
          </div>
        </div>

        <div v-if="loading" class="p-12 text-center font-body text-body-sm text-text-secondary">
          Memuat data identitas siswa...
        </div>
        <div v-else-if="error" class="p-6 font-body text-body-sm text-error">
          {{ error }}
        </div>
        <div v-else-if="filteredStudents.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle/60 border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Lengkap</th>
                <th class="py-3 px-4">Tempat, Tgl Lahir</th>
                <th class="py-3 px-3 text-center">L/P</th>
                <th class="py-3 px-4">Agama</th>
                <th class="py-3 px-4">Orang Tua / Wali</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="stu in filteredStudents" :key="stu.id" class="hover:bg-surface-subtle/40">
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary whitespace-nowrap">
                  {{ stu.nisn || '-' }}
                </td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">
                  {{ stu.name || '-' }}
                </td>
                <td class="py-3 px-4 text-text-secondary">
                  {{ formatTtl(stu) }}
                </td>
                <td class="py-3 px-3 text-center font-mono text-mono-sm text-text-primary">
                  {{ stu.gender || '-' }}
                </td>
                <td class="py-3 px-4 text-text-secondary">
                  {{ stu.religion || '-' }}
                </td>
                <td class="py-3 px-4 text-text-primary">
                  {{ primaryParentName(stu) }}
                </td>
                <td class="py-3 px-4">
                  <span class="whitespace-nowrap px-2.5 py-0.5 rounded-full font-label text-label-sm"
                    :class="isComplete(stu) ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'">
                    {{ isComplete(stu) ? 'Lengkap' : 'Perlu Lengkapi' }}
                  </span>
                </td>
                <td class="py-3 px-4 text-right">
                  <div class="inline-flex items-center justify-end gap-1.5">
                    <button type="button" @click="openDetail(stu)"
                      class="px-2.5 py-1 rounded-md bg-surface-subtle hover:bg-border/60 font-label text-label-sm text-text-primary cursor-pointer">
                      Detail
                    </button>
                    <button type="button" @click="openEdit(stu)"
                      class="px-2.5 py-1 rounded-md bg-primary-soft hover:bg-blue-100 font-label text-label-sm text-on-primary-soft cursor-pointer">
                      Edit
                    </button>
                    <button type="button" @click="printSingle(stu)"
                      class="px-2.5 py-1 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary inline-flex items-center gap-1 cursor-pointer">
                      <Printer class="w-3.5 h-3.5" />
                      <span>Cetak</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center font-body text-body-sm text-text-secondary">
          {{ searchQuery ? 'Tidak ada siswa yang cocok dengan pencarian.' : 'Belum ada data siswa di kelas perwalian.' }}
        </div>
      </section>
    </template>

    <!-- Modal Detail Profil Rapor (Format Identitas Peserta Didik) -->
    <div v-if="detailStudent"
      class="fixed inset-0 z-50 bg-secondary/60 backdrop-blur-[2px] flex items-center justify-center p-4 print:hidden"
      @click.self="detailStudent = null">
      <div role="dialog" aria-modal="true" aria-labelledby="modal-detail-title"
        class="bg-white text-black border border-neutral-300 rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[92vh]">
        <div
          class="px-5 py-3 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between gap-4 shrink-0">
          <h3 id="modal-detail-title" class="font-headline text-title-md text-neutral-900">
            Identitas Peserta Didik — {{ detailStudent.name || '-' }}
          </h3>
          <button type="button" aria-label="Tutup detail profil" @click="detailStudent = null"
            class="p-1 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/70 cursor-pointer">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="p-6 sm:p-10 overflow-y-auto bg-white">
          <article class="mx-auto max-w-[650px] text-neutral-900 text-[13px] leading-[1.45] font-sans">
            <h1 class="text-center text-[18px] font-bold uppercase tracking-wide mb-7">
              Identitas Peserta Didik
            </h1>

            <table class="w-full border-collapse">
              <tbody>
                <tr v-for="(row, idx) in getIdentityRows(detailStudent)" :key="idx">
                  <template v-if="row.hideColon">
                    <td colspan="3" class="align-top py-[2px] pt-[5px]">
                      <span v-if="row.num" class="inline-block w-6 tabular-nums">{{ row.num }}</span>
                      <span>{{ row.label }}</span>
                    </td>
                  </template>
                  <template v-else>
                    <td class="align-top py-[2px] pr-2 w-[50%] sm:w-[48%]"
                      :class="[row.indent ? 'pl-6' : '', row.spacerTop ? 'pt-3' : '']">
                      <span v-if="row.num" class="inline-block w-6 tabular-nums">{{ row.num }}</span>
                      <span v-else-if="row.sub" class="inline-block w-5">{{ row.sub }}</span>
                      <span>{{ row.label }}</span>
                    </td>
                    <td class="align-top py-[2px] w-4 text-center" :class="row.spacerTop ? 'pt-3' : ''">:</td>
                    <td class="align-top py-[2px] pl-2"
                      :class="[row.uppercase ? 'uppercase' : '', row.spacerTop ? 'pt-3' : '']">
                      {{ row.value }}
                    </td>
                  </template>
                </tr>
              </tbody>
            </table>

            <div class="mt-12 flex items-start justify-between gap-6">
              <div
                class="w-[100px] h-[132px] border border-neutral-900 flex flex-col items-center justify-center text-center text-[12px] leading-snug shrink-0 ml-4">
                <img v-if="detailStudent.pasFoto" :src="detailStudent.pasFoto" alt="Pas Foto Siswa"
                  class="w-full h-full object-cover" />
                <template v-else>
                  <span>Pas Foto</span>
                  <span>3 cm x 4 cm</span>
                </template>
              </div>

              <div class="w-[260px] text-[13px] leading-[1.5]">
                <p>{{ endorsementLine }}</p>
                <p class="mt-3">{{ principalHeading }}</p>
                <div class="h-16 flex items-end">
                  <img v-if="settings.principalSignature" :src="settings.principalSignature"
                    alt="Tanda tangan Kepala Sekolah" class="h-14 object-contain" />
                </div>
                <p class="underline">
                  ( {{ settings.principalName || '.........................' }} )
                </p>
                <p class="font-bold mt-1">
                  NIP. {{ settings.principalNip || '-' }}
                </p>
              </div>
            </div>
          </article>
        </div>

        <div class="px-5 py-3 bg-neutral-50 border-t border-neutral-200 flex items-center justify-end gap-2.5 shrink-0">
          <button type="button" @click="detailStudent = null"
            class="px-4 py-2 rounded-lg border border-neutral-300 bg-white font-label text-label-sm text-neutral-800 hover:bg-neutral-100 cursor-pointer">
            Tutup
          </button>
          <button type="button" @click="printSingle(detailStudent)"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm hover:bg-blue-700 cursor-pointer">
            <Printer class="w-4 h-4" />
            <span>Cetak Profil Rapor</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Edit Profil Rapor Siswa -->
    <div v-if="editingStudent"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-[2px] flex items-center justify-center p-4 print:hidden"
      @click.self="closeEdit">
      <form role="dialog" aria-modal="true" aria-labelledby="modal-edit-title" @submit.prevent="submitEdit"
        class="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="px-6 py-4 bg-blue-600 text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <p class="font-label text-label-sm text-blue-100 uppercase tracking-wider">Perbarui Identitas Rapor</p>
            <h3 id="modal-edit-title" class="font-headline text-title-lg text-white">Edit Profil Rapor Siswa</h3>
          </div>
          <button type="button" aria-label="Tutup form edit" @click="closeEdit"
            class="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="p-6 space-y-4 overflow-y-auto">

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Nama Lengkap</span>
              <input v-model.trim="editForm.name" type="text" required
                class="rounded-lg border border-border bg-background font-body text-body-sm" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">NISN</span>
              <input v-model.trim="editForm.nisn" type="text" required
                class="rounded-lg border border-border bg-background font-mono text-mono-sm" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Tempat Lahir</span>
              <input v-model.trim="editForm.birthPlace" type="text"
                class="rounded-lg border border-border bg-background font-body text-body-sm" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Tanggal Lahir (6 digit DDMMYY)</span>
              <input v-model.trim="editForm.tanggal_lahir" type="text" placeholder="Contoh: 140509" maxlength="6"
                class="rounded-lg border border-border bg-background font-mono text-mono-sm" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Jenis Kelamin</span>
              <select v-model="editForm.gender"
                class="rounded-lg border border-border bg-background font-body text-body-sm">
                <option value="L">Laki-laki (L)</option>
                <option value="P">Perempuan (P)</option>
              </select>
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Agama</span>
              <select v-model="editForm.religion"
                class="rounded-lg border border-border bg-background font-body text-body-sm">
                <option value="">— Pilih —</option>
                <option value="Islam">Islam</option>
                <option value="Kristen">Kristen</option>
                <option value="Katolik">Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
              </select>
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Nama Ayah</span>
              <input v-model.trim="editForm.fatherName" type="text"
                class="rounded-lg border border-border bg-background font-body text-body-sm" />
            </label>
            <label class="flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Nama Ibu</span>
              <input v-model.trim="editForm.motherName" type="text"
                class="rounded-lg border border-border bg-background font-body text-body-sm" />
            </label>
            <label class="sm:col-span-2 flex flex-col gap-1">
              <span class="font-label text-label-sm text-text-secondary">Alamat Peserta Didik</span>
              <input v-model.trim="editForm.address" type="text"
                class="rounded-lg border border-border bg-background font-body text-body-sm" />
            </label>
          </div>

          <div v-if="editError"
            class="px-3 py-2 rounded-lg bg-error/10 border border-error/30 font-body text-body-sm text-error">
            {{ editError }}
          </div>
        </div>

        <div
          class="px-6 py-3.5 bg-surface-subtle border-t border-border flex items-center justify-end gap-2.5 shrink-0">
          <button type="button" @click="closeEdit"
            class="px-4 py-2 rounded-lg border border-border bg-surface font-label text-label-sm text-text-primary hover:bg-surface-subtle cursor-pointer">
            Batal
          </button>
          <button type="submit" :disabled="savingEdit"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm hover:bg-blue-700 disabled:opacity-50 cursor-pointer">
            <Save class="w-4 h-4" />
            <span>{{ savingEdit ? 'Menyimpan...' : 'Simpan Perubahan' }}</span>
          </button>
        </div>
      </form>
    </div>

    <!-- Print-only A4 Sheet -->
    <div v-if="printTargets.length > 0" class="hidden print:block">
      <article v-for="(stu, idx) in printTargets" :key="stu.id || idx"
        class="px-5 py-2 text-black bg-white text-[11.5px] leading-[1.3] font-sans"
        :class="idx < printTargets.length - 1 ? 'break-after-page' : ''">
        <h1 class="text-center text-[17px] font-bold uppercase tracking-wide mb-5">
          Identitas Peserta Didik
        </h1>

        <table class="w-full border-collapse">
          <tbody>
            <tr v-for="(row, rIdx) in getIdentityRows(stu)" :key="rIdx">
              <template v-if="row.hideColon">
                <td colspan="3" class="align-top py-[1px] pt-[4px]">
                  <span v-if="row.num" class="inline-block w-6 tabular-nums">{{ row.num }}</span>
                  <span>{{ row.label }}</span>
                </td>
              </template>
              <template v-else>
                <td class="align-top py-[1px] pr-2 w-[48%]"
                  :class="[row.indent ? 'pl-6' : '', row.spacerTop ? 'pt-2.5' : '']">
                  <span v-if="row.num" class="inline-block w-6 tabular-nums">{{ row.num }}</span>
                  <span v-else-if="row.sub" class="inline-block w-5">{{ row.sub }}</span>
                  <span>{{ row.label }}</span>
                </td>
                <td class="align-top py-[1px] w-4 text-center" :class="row.spacerTop ? 'pt-2.5' : ''">:</td>
                <td class="align-top py-[1px] pl-2"
                  :class="[row.uppercase ? 'uppercase' : '', row.spacerTop ? 'pt-2.5' : '']">
                  {{ row.value }}
                </td>
              </template>
            </tr>
          </tbody>
        </table>

        <footer class="mt-8 flex items-start justify-between gap-6 break-inside-avoid">
          <div
            class="w-[30mm] h-[40mm] border border-black flex flex-col items-center justify-center text-center text-[11px] leading-snug shrink-0 ml-4">
            <img v-if="stu.pasFoto" :src="stu.pasFoto" alt="Pas Foto Siswa" class="w-full h-full object-cover" />
            <template v-else>
              <span>Pas Foto</span>
              <span>3 cm x 4 cm</span>
            </template>
          </div>
          <div class="w-[260px] text-[12px] leading-[1.45]">
            <p>{{ endorsementLine }}</p>
            <p class="mt-2.5">{{ principalHeading }}</p>
            <div class="h-14 flex items-end">
              <img v-if="settings.principalSignature" :src="settings.principalSignature"
                alt="Tanda tangan Kepala Sekolah" class="h-12 object-contain" />
            </div>
            <p class="underline">( {{ settings.principalName || '.........................' }} )</p>
            <p class="font-bold mt-0.5">NIP. {{ settings.principalNip || '-' }}</p>
          </div>
        </footer>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch, nextTick } from 'vue'
import { ArrowLeft, Printer, Search, X, Save, Info } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import { getTeacherClassStudents } from '../../services/api/guru'
import { getReportCardSettings } from '../../services/api/eRapor'
import { updateSiswa, getSiswaDetail } from '../../services/api/siswa'

const auth = useAuthStore()
const ui = inject('guruUI', { showToast: () => { } })
const ctx = inject('guruContext')

const homeroomClass = computed(() => ctx.homeroomClass.value)
const schoolName = computed(() => auth.schoolName || 'SIMS Sekolah')

const students = ref([])
const loading = ref(true)
const error = ref('')
const searchQuery = ref('')
const detailStudent = ref(null)

const editingStudent = ref(null)
const savingEdit = ref(false)
const editError = ref('')
const editForm = reactive({
  name: '',
  nisn: '',
  birthPlace: '',
  tanggal_lahir: '',
  gender: 'L',
  religion: '',
  fatherName: '',
  motherName: '',
  address: '',
})

const printTargets = ref([])

// Cache pasFoto per siswa agar detail report-card tidak di-fetch berulang kali
const pasFotoCache = new Map()

/**
 * Normalisasi data siswa untuk memastikan properti foto/pasFoto terbaca dari
 * berbagai variasi nama properti backend maupun nested object (res.data, res.data.student, res.data.biodata),
 * serta jika berupa path relatif (/uploads/... atau /storage/...) digabungkan dengan VITE_API_BASE_URL.
 */
function normalizeStudent(rawStu) {
  if (!rawStu) return {}
  const unwrapped = rawStu.student || rawStu.biodata || rawStu.data || rawStu
  const stu = { ...rawStu, ...unwrapped }

  const rawPhoto =
    stu.pasFoto ||
    stu.pas_foto ||
    stu.foto ||
    stu.fotoProfil ||
    stu.foto_profil ||
    stu.photo ||
    stu.photoUrl ||
    stu.photo_url ||
    stu.avatar ||
    stu.user?.avatar ||
    stu.profile?.pasFoto ||
    stu.profile?.foto ||
    stu.student?.pasFoto ||
    stu.student?.foto ||
    ''

  if (rawPhoto) {
    let resolved = String(rawPhoto).trim()
    if (resolved && !resolved.startsWith('data:') && !resolved.startsWith('http://') && !resolved.startsWith('https://')) {
      const baseUrl = (
        import.meta.env.VITE_API_BASE_URL ||
        import.meta.env.VITE_API_URL ||
        'https://api-ternant-v2.vercel.app'
      ).replace(/\/+$/, '')
      if (resolved.startsWith('/')) {
        resolved = `${baseUrl}${resolved}`
      } else {
        resolved = `${baseUrl}/${resolved.replace(/^\/+/, '')}`
      }
    }
    stu.pasFoto = resolved
  } else {
    stu.pasFoto = ''
  }

  // Basic fields fallback
  if (!stu.name) stu.name = stu.nama || stu.nama_lengkap || ''
  if (!stu.nisn) stu.nisn = stu.nisn || stu.nis || ''
  if (!stu.birthPlace) stu.birthPlace = stu.birthPlace || stu.birth_place || stu.tempat_lahir || ''
  if (!stu.tanggal_lahir) stu.tanggal_lahir = stu.tanggal_lahir || stu.birth_date || stu.tanggalLahir || ''
  if (!stu.gender) stu.gender = stu.gender || stu.jenis_kelamin || stu.sex || 'L'
  if (!stu.religion) stu.religion = stu.religion || stu.agama || ''

  // Ensure parents mapping
  const parentsData = stu.parents || stu.orang_tua || {}
  const fatherName = parentsData.fatherName || parentsData.father_name || stu.fatherName || stu.father_name || stu.ayah || stu.nama_ayah || ''
  const motherName = parentsData.motherName || parentsData.mother_name || stu.motherName || stu.mother_name || stu.ibu || stu.nama_ibu || ''
  const parentsAddress = parentsData.address || parentsData.address_parents || stu.parentsAddress || stu.parents_address || stu.address || ''
  const parentsPhone = parentsData.phone || parentsData.phone_parents || stu.parentsPhone || stu.parents_phone || stu.phone || ''
  const fatherOccupation = parentsData.fatherOccupation || parentsData.father_occupation || stu.fatherOccupation || ''
  const motherOccupation = parentsData.motherOccupation || parentsData.mother_occupation || stu.motherOccupation || ''

  stu.parents = {
    fatherName,
    motherName,
    address: parentsAddress,
    phone: parentsPhone,
    fatherOccupation,
    motherOccupation,
  }

  // Ensure address
  if (!stu.address) {
    stu.address = stu.studentAddress || stu.student_address || stu.alamat || ''
  }

  // Guardian
  const guardianData = stu.guardian || stu.wali || {}
  stu.guardian = {
    name: guardianData.name || guardianData.nama || stu.guardianName || '',
    address: guardianData.address || guardianData.alamat || '',
    occupation: guardianData.occupation || guardianData.pekerjaan || '',
  }

  // Ensure previousEducation & SKHUN mapping
  const prevEdu = stu.previousEducation || stu.previous_education || {}
  stu.previousEducation = {
    schoolName: prevEdu.schoolName || prevEdu.school_name || stu.previousSchoolName || stu.school_origin || stu.asal_sekolah || '',
    schoolAddress: prevEdu.schoolAddress || prevEdu.school_address || stu.previousSchoolAddress || '',
    certificateYear: prevEdu.certificateYear || prevEdu.certificate_year || stu.certificateYear || '',
    certificateNumber: prevEdu.certificateNumber || prevEdu.certificate_number || stu.certificateNumber || '',
    skhunYear: prevEdu.skhunYear || prevEdu.skhun_year || stu.skhunYear || '',
    skhunNumber: prevEdu.skhunNumber || prevEdu.skhun_number || stu.skhunNumber || '',
  }

  return stu
}

/**
 * Ambil biodata lengkap (termasuk pasFoto) dari detail siswa (GET /students/:id).
 */
async function hydrateStudentPhoto(stu) {
  if (!stu || !stu.id) return stu
  const key = String(stu.id)

  try {
    const res = await getSiswaDetail(stu.id)
    const rawData = res?.data || res || {}
    const normalized = normalizeStudent(rawData)
    Object.assign(stu, normalized)
    if (stu.pasFoto) {
      pasFotoCache.set(key, stu.pasFoto)
      return stu
    }
  } catch {
    // fallback to cache
  }

  if (pasFotoCache.has(key)) {
    const cached = pasFotoCache.get(key)
    if (cached) stu.pasFoto = cached
    return stu
  }

  return stu
}

const settings = reactive({
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
  principalSignature: '',
})

const endorsementLine = computed(() =>
  [settings.endorsementPlace, settings.endorsementDate].filter(Boolean).join(', ') || '-'
)

const principalHeading = computed(() => {
  const title = String(settings.principalTitle || 'Kepala Sekolah').trim()
  const school = String(schoolName.value || '').trim()
  if (!school) return title
  if (title.toLowerCase().includes(school.toLowerCase())) return title
  if (title.toLowerCase() === 'kepala sekolah') return `Kepala ${school}`
  return `${title} ${school}`
})

const NUMBER_WORDS_ID = [
  '', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh',
  'Sebelas', 'Dua Belas', 'Tiga Belas', 'Empat Belas', 'Lima Belas', 'Enam Belas', 'Tujuh Belas',
  'Delapan Belas', 'Sembilan Belas', 'Dua Puluh',
]

function formatChildOrder(order) {
  if (order === null || order === undefined || order === '') return '-'
  const num = Number(order)
  if (Number.isInteger(num) && num >= 1 && num <= 20) {
    return `${NUMBER_WORDS_ID[num]} (${num})`
  }
  return String(order)
}

function formatAdmissionSemester(sem) {
  const v = String(sem || '').trim().toLowerCase()
  if (v === 'ganjil' || v === '1') return 'I (satu)'
  if (v === 'genap' || v === '2') return 'II (dua)'
  return sem || '-'
}

function getIdentityRows(stu) {
  if (!stu) return []
  return [
    { num: '1.', label: 'Nama Peserta Didik (lengkap)', value: stu.name || '-', uppercase: true },
    { num: '2.', label: 'Nomor Induk Siswa Nasional', value: stu.nisn || '-' },
    { num: '3.', label: 'Tempat dan Tanggal Lahir', value: formatTtl(stu) },
    { num: '4.', label: 'Jenis Kelamin', value: formatGender(stu.gender) },
    { num: '5.', label: 'Agama', value: stu.religion || '-' },
    { num: '6.', label: 'Anak ke', value: formatChildOrder(stu.childOrder) },
    { num: '7.', label: 'Status dalam Keluarga', value: stu.familyStatus || '-' },
    { num: '8.', label: 'Alamat Peserta Didik', value: stu.address || '-' },
    { indent: true, label: 'Telepon', value: stu.phone || '-' },
    { num: '9.', label: 'Diterima di Sekolah ini', hideColon: true },
    { indent: true, sub: 'a.', label: 'Di Kelas', value: stu.admission?.className || '-' },
    { indent: true, sub: 'b.', label: 'Pada Tanggal', value: stu.admission?.acceptedDate || '-' },
    { indent: true, sub: 'c.', label: 'Semester', value: formatAdmissionSemester(stu.admission?.semester) },
    { num: '10.', label: 'Sekolah Asal', hideColon: true },
    { indent: true, sub: 'a.', label: 'Nama Sekolah', value: stu.previousEducation?.schoolName || '-' },
    { indent: true, sub: 'b.', label: 'Alamat', value: stu.previousEducation?.schoolAddress || '-' },
    { num: '11.', label: 'Ijazah SMP/MTs/Paket B', hideColon: true },
    { indent: true, sub: 'a.', label: 'Tahun', value: stu.previousEducation?.certificateYear || '-' },
    { indent: true, sub: 'b.', label: 'Nomor', value: stu.previousEducation?.certificateNumber || '-' },
    { num: '12.', label: 'Surat Keterangan Hasil Ujian Nasional (SKHUN) SMP/MTs, Paket B', hideColon: true },
    { indent: true, sub: 'a.', label: 'Tahun', value: stu.previousEducation?.skhunYear || '-' },
    { indent: true, sub: 'b.', label: 'Nomor', value: stu.previousEducation?.skhunNumber || '-' },
    { num: '13.', label: 'Orang Tua', hideColon: true },
    { indent: true, sub: 'a.', label: 'Ayah', value: stu.parents?.fatherName || '-', uppercase: true },
    { indent: true, sub: 'b.', label: 'Ibu', value: stu.parents?.motherName || '-', uppercase: true },
    { num: '14.', label: 'Alamat Orang Tua', value: stu.parents?.address || '-' },
    { indent: true, label: 'Telepon', value: stu.parents?.phone || '-' },
    { num: '15.', label: 'Pekerjaan Orang Tua', hideColon: true },
    { indent: true, sub: 'a.', label: 'Ayah', value: stu.parents?.fatherOccupation || '-' },
    { indent: true, sub: 'b.', label: 'Ibu', value: stu.parents?.motherOccupation || '-' },
    { num: '16.', label: 'Nama Wali', value: stu.guardian?.name || '-', spacerTop: true },
    { num: '17.', label: 'Alamat Wali', value: stu.guardian?.address || '-' },
    { num: '18.', label: 'Pekerjaan Wali', value: stu.guardian?.occupation || '-' },
  ]
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

function formatBirthDate(code) {
  const raw = String(code || '').trim()
  if (!raw) return ''
  if (/^\d{6}$/.test(raw)) {
    const dd = raw.slice(0, 2)
    const mm = Number(raw.slice(2, 4))
    const yy = Number(raw.slice(4, 6))
    const year = yy <= 35 ? 2000 + yy : 1900 + yy
    if (mm >= 1 && mm <= 12) return `${dd} ${MONTHS_ID[mm - 1]} ${year}`
  }
  return raw
}

function formatTtl(stu) {
  const place = stu?.birthPlace || ''
  const date = formatBirthDate(stu?.tanggal_lahir)
  if (place && date) return `${place}, ${date}`
  return place || date || '-'
}

function formatGender(g) {
  if (g === 'L') return 'Laki-Laki'
  if (g === 'P') return 'Perempuan'
  return '-'
}

function primaryParentName(stu) {
  return stu?.parents?.fatherName || stu?.parents?.motherName || stu?.guardian?.name || '-'
}

function isComplete(stu) {
  return Boolean(
    stu?.nisn &&
    stu?.name &&
    stu?.birthPlace &&
    stu?.religion &&
    stu?.address &&
    stu?.pasFoto &&
    (stu?.parents?.fatherName || stu?.parents?.motherName || stu?.guardian?.name)
  )
}

const completeCount = computed(() => students.value.filter(isComplete).length)
const incompleteCount = computed(() => Math.max(0, students.value.length - completeCount.value))

const filteredStudents = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return students.value
  return students.value.filter(
    (s) =>
      (s.name || '').toLowerCase().includes(q) ||
      (s.nisn || '').toLowerCase().includes(q)
  )
})

function openEdit(stu) {
  editingStudent.value = stu
  editError.value = ''
  editForm.name = stu.name || ''
  editForm.nisn = stu.nisn || ''
  editForm.birthPlace = stu.birthPlace || ''
  editForm.tanggal_lahir = stu.tanggal_lahir || ''
  editForm.gender = stu.gender || 'L'
  editForm.religion = stu.religion || ''
  editForm.fatherName = stu.parents?.fatherName || ''
  editForm.motherName = stu.parents?.motherName || ''
  editForm.address = stu.address || ''
}

function closeEdit() {
  editingStudent.value = null
  editError.value = ''
}

async function submitEdit() {
  if (!editingStudent.value?.id) return
  savingEdit.value = true
  editError.value = ''
  try {
    const payload = {
      name: editForm.name,
      nisn: editForm.nisn,
      gender: editForm.gender,
      ...(editForm.birthPlace ? { birthPlace: editForm.birthPlace } : {}),
      ...(editForm.tanggal_lahir ? { tanggal_lahir: editForm.tanggal_lahir } : {}),
      ...(editForm.religion ? { religion: editForm.religion } : {}),
      ...(editForm.address ? { address: editForm.address } : {}),
      parents: {
        ...(editingStudent.value.parents || {}),
        ...(editForm.fatherName ? { fatherName: editForm.fatherName } : {}),
        ...(editForm.motherName ? { motherName: editForm.motherName } : {}),
      },
    }
    await updateSiswa(editingStudent.value.id, payload)
    ui.showToast(`Profil rapor ${editForm.name} berhasil diperbarui.`)
    closeEdit()
    await loadData()
  } catch (err) {
    editError.value = err?.message || 'Gagal memperbarui data siswa (memerlukan akses Admin/TU).'
  } finally {
    savingEdit.value = false
  }
}

async function openDetail(stu) {
  detailStudent.value = stu
  await hydrateStudentPhoto(stu)
}

async function printSingle(stu) {
  await hydrateStudentPhoto(stu)
  printTargets.value = [stu]
  await nextTick()
  window.print()
}

async function printMass() {
  if (students.value.length === 0) return
  await Promise.allSettled(students.value.map((stu) => hydrateStudentPhoto(stu)))
  printTargets.value = [...students.value]
  await nextTick()
  window.print()
}

async function loadData() {
  const classId = homeroomClass.value?.id
  if (!classId) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    const [stuRes, setRes] = await Promise.allSettled([
      getTeacherClassStudents(classId, { limit: 100 }),
      getReportCardSettings(),
    ])

    let rawList = []
    if (stuRes.status === 'fulfilled') {
      rawList = Array.isArray(stuRes.value) ? stuRes.value : stuRes.value?.data || []
    } else {
      error.value = stuRes.reason?.message || 'Gagal memuat data siswa.'
    }

    const initialStudents = rawList.map((s) => normalizeStudent(s))

    // Ambil detail siswa (GET /students/:id) secara paralel untuk setiap siswa
    const detailPromises = initialStudents.map(async (stu) => {
      if (!stu.id) return stu
      try {
        const res = await getSiswaDetail(stu.id)
        const rawData = res?.data || res || {}
        const normalized = normalizeStudent(rawData)
        Object.assign(stu, normalized)
        if (stu.pasFoto) {
          pasFotoCache.set(String(stu.id), stu.pasFoto)
        }
      } catch {
        // Biarkan data dasar jika detail gagal
      }
      return stu
    })

    await Promise.allSettled(detailPromises)

    students.value = initialStudents.sort((a, b) =>
      String(a.name || '').localeCompare(String(b.name || ''), 'id')
    )

    if (setRes.status === 'fulfilled') {
      const data = setRes.value?.data || setRes.value
      if (data) Object.assign(settings, data)
    }
  } finally {
    loading.value = false
  }
}

watch(
  () => homeroomClass.value?.id,
  () => loadData(),
  { immediate: true }
)
</script>

<style scoped>
@media print {
  @page {
    size: A4 portrait;
    margin: 10mm 12mm;
  }
}
</style>
