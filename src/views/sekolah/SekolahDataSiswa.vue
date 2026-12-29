<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Header + Operational Actions -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Manajemen Data Siswa</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola data induk {{ totalStudentsFormatted }} siswa aktif, kenaikan kelas, mutasi, serta impor/ekspor CSV.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <router-link
          :to="tenantPath('/sekolah/impor-excel')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors"
        >
          <FileSpreadsheet aria-hidden="true" class="w-4 h-4 text-primary" />
          <span>Impor Excel (.xlsx)</span>
        </router-link>
        <button
          type="button"
          @click="activeModal = 'promote'"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <ArrowUpCircle aria-hidden="true" class="w-4 h-4" />
          <span>Naik Kelas</span>
        </button>
        <button
          type="button"
          @click="activeModal = 'transfer'"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <ArrowRightLeft aria-hidden="true" class="w-4 h-4" />
          <span>Mutasi</span>
        </button>
        <router-link
          :to="tenantPath('/sekolah/siswa/tambah')"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md transition-colors"
        >
          <Plus aria-hidden="true" class="w-4 h-4" />
          <span>Tambah Siswa</span>
        </router-link>
      </div>
    </div>

    <!-- Search & Filters -->
    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
      <div class="relative">
        <Search aria-hidden="true" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          v-model.trim="searchQuery"
          type="text"
          placeholder="Cari nama, NIS, atau NISN..."
          class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
        >
      </div>
      <select v-model="classFilter" aria-label="Filter Kelas" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Kelas ({{ classesList.length || 42 }} Rombel)</option>
        <option v-for="cls in classesList" :key="cls.id || cls._id" :value="cls.name || cls.nama">
          {{ cls.name || cls.nama }}
        </option>
      </select>
      <select v-model="statusFilter" aria-label="Filter Status" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Status</option>
        <option value="active">Aktif</option>
        <option value="inactive">Tidak Aktif</option>
      </select>
      <select v-model="cohortFilter" aria-label="Filter Angkatan" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Angkatan 2024 – 2026</option>
        <option value="2026">2026 (Kelas X)</option>
        <option value="2025">2025 (Kelas XI)</option>
        <option value="2024">2024 (Kelas XII)</option>
      </select>
    </div>

    <!-- Error Banner -->
    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/40 bg-error-soft text-on-error-soft font-body text-body-sm flex items-center justify-between gap-3"
    >
      <span>{{ errorMessage }}</span>
      <button type="button" @click="loadStudents" class="font-label text-label-sm underline cursor-pointer">
        Muat Ulang
      </button>
    </div>

    <!-- Data Table -->
    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Siswa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NISN</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Murid</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="loading">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Memuat data siswa...
              </td>
            </tr>

            <tr v-else-if="filteredStudents.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada data siswa yang sesuai dengan filter.
              </td>
            </tr>

            <tr
              v-else
              v-for="student in filteredStudents"
              :key="student.id"
              class="hover:bg-surface-subtle/50 transition-colors"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <span :class="avatarClass(student.variant)" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                    {{ student.initials }}
                  </span>
                  <div>
                    <p class="font-medium text-text-primary">{{ student.name }}</p>
                    <p class="text-text-secondary">{{ student.gender }} • {{ student.birthPlace || '—' }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ student.nisn }}</td>
              <td class="px-4 py-3">
                <p class="text-text-primary">{{ student.kelas }}</p>
                <p v-if="student.homeroomTeacher !== 'Belum Ditugaskan'" class="text-xs text-text-secondary">
                  Wali: {{ student.homeroomTeacher }}
                </p>
              </td>
              <td class="px-4 py-3">
                <p class="text-text-primary">{{ student.guardian }}</p>
                <p v-if="student.guardianPhone" class="text-xs font-mono text-text-secondary mt-0.5">HP: {{ student.guardianPhone }}</p>
              </td>
              <td class="px-4 py-3">
                <span :class="statusClass(student.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                  {{ student.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                <button
                  type="button"
                  @click="openDetail(student)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Detail
                </button>
                <button
                  type="button"
                  @click="openEdit(student)"
                  class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span class="font-body text-body-sm text-text-secondary">
          Menampilkan {{ filteredStudents.length > 0 ? `1–${filteredStudents.length}` : '0' }} dari {{ totalStudentsFormatted }} siswa
        </span>
        <div class="flex items-center gap-1">
          <button
            type="button"
            :disabled="currentPage <= 1"
            @click="currentPage--"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary disabled:opacity-40 cursor-pointer"
          >
            Sebelumnya
          </button>
          <button
            v-for="page in [1, 2, 3]"
            :key="page"
            type="button"
            @click="currentPage = page"
            :class="currentPage === page ? 'bg-primary text-on-primary' : 'border border-border text-text-primary'"
            class="px-3 py-1 rounded-md text-label-sm cursor-pointer"
          >
            {{ page }}
          </button>
          <button
            type="button"
            @click="currentPage++"
            class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </article>

    <!-- MODAL: STUDENT DETAIL -->
    <div
      v-if="activeModal === 'detail' && selectedStudent"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm overflow-y-auto"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-2xl w-full p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between border-b border-border pb-3">
          <div class="flex items-center gap-3">
            <span class="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-title-md">
              {{ selectedStudent.initials }}
            </span>
            <div>
              <h2 class="font-headline text-title-lg text-text-primary">{{ selectedStudent.name }}</h2>
              <p class="font-body text-body-sm text-text-secondary">
                NISN {{ selectedStudent.nisn }} • Kelas {{ selectedStudent.kelas }}
              </p>
            </div>
          </div>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm">
          <div><dt class="text-text-secondary">Nama Lengkap</dt><dd class="font-medium text-text-primary">{{ selectedStudent.name }}</dd></div>
          <div><dt class="text-text-secondary">NISN</dt><dd class="font-medium font-mono text-text-primary">{{ selectedStudent.nisn }}</dd></div>
          <div><dt class="text-text-secondary">Tempat, Tgl Lahir</dt><dd class="font-medium text-text-primary">{{ selectedStudent.birth }}</dd></div>
          <div><dt class="text-text-secondary">Jenis Kelamin</dt><dd class="font-medium text-text-primary">{{ selectedStudent.gender }}</dd></div>
          <div><dt class="text-text-secondary">Agama</dt><dd class="font-medium text-text-primary">{{ selectedStudent.religion }}</dd></div>
          <div><dt class="text-text-secondary">Status Keaktifan</dt><dd class="font-medium text-text-primary">{{ selectedStudent.statusLabel }}</dd></div>
          <div><dt class="text-text-secondary">Anak Ke / Status Keluarga</dt><dd class="font-medium text-text-primary">{{ selectedStudent.childOrder }} / {{ selectedStudent.familyStatus }}</dd></div>
          <div><dt class="text-text-secondary">Pendidikan Sebelumnya</dt><dd class="font-medium text-text-primary">{{ selectedStudent.previousEdu }}</dd></div>
          <div class="sm:col-span-2"><dt class="text-text-secondary">Alamat Tempat Tinggal</dt><dd class="font-medium text-text-primary">{{ selectedStudent.address }}</dd></div>
          <div><dt class="text-text-secondary">Nama Ayah</dt><dd class="font-medium text-text-primary">{{ selectedStudent.fatherName }}</dd></div>
          <div><dt class="text-text-secondary">Nama Ibu</dt><dd class="font-medium text-text-primary">{{ selectedStudent.motherName }}</dd></div>
          <div><dt class="text-text-secondary">Wali Murid</dt><dd class="font-medium text-text-primary">{{ selectedStudent.guardian }}</dd></div>
          <div><dt class="text-text-secondary">No. HP Wali / Ortu</dt><dd class="font-medium font-mono text-text-primary">{{ selectedStudent.guardianPhone || '—' }}</dd></div>
          <div><dt class="text-text-secondary">Rombel / Kelas</dt><dd class="font-medium text-text-primary">{{ selectedStudent.kelas }}</dd></div>
          <div><dt class="text-text-secondary">Wali Kelas</dt><dd class="font-medium text-text-primary">{{ selectedStudent.homeroomTeacher }}</dd></div>
        </dl>
        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Tutup</button>
          <button type="button" @click="openEdit(selectedStudent)" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Edit Siswa
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: EDIT STUDENT -->
    <div
      v-if="activeModal === 'form'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm overflow-y-auto"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-2xl w-full p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Form Data Siswa</h2>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap *</label>
            <input v-model.trim="editForm.name" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">NISN *</label>
            <input v-model.trim="editForm.nisn" type="text" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tempat Lahir</label>
            <input v-model.trim="editForm.birthPlace" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Lahir (6 digit ddmmyy)</label>
            <input v-model.trim="editForm.tanggal_lahir" type="text" maxlength="6" placeholder="101008" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jenis Kelamin</label>
            <select v-model="editForm.gender" class="w-full rounded-md border-border text-body-sm">
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Agama</label>
            <select v-model="editForm.religion" class="w-full rounded-md border-border text-body-sm">
              <option value="Islam">Islam</option>
              <option value="Kristen Protestan">Kristen Protestan</option>
              <option value="Katolik">Katolik</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddha">Buddha</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Anak Ke</label>
            <input v-model="editForm.childOrder" type="number" min="1" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Status dalam Keluarga</label>
            <input v-model.trim="editForm.familyStatus" type="text" placeholder="Anak Kandung" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Status Keaktifan</label>
            <select v-model="editForm.status" class="w-full rounded-md border-border text-body-sm">
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">No. Telepon Siswa</label>
            <input v-model.trim="editForm.phone" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div class="sm:col-span-2">
            <label class="block font-label text-label-sm text-text-secondary mb-1">Alamat Tempat Tinggal</label>
            <input v-model.trim="editForm.address" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Ayah</label>
            <input v-model.trim="editForm.fatherName" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Ibu</label>
            <input v-model.trim="editForm.motherName" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pekerjaan Ayah</label>
            <input v-model.trim="editForm.fatherOccupation" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pekerjaan Ibu</label>
            <input v-model.trim="editForm.motherOccupation" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Wali Murid</label>
            <input v-model.trim="editForm.guardianName" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">No. HP Wali / Ortu</label>
            <input v-model.trim="editForm.parentPhone" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Alamat Wali</label>
            <input v-model.trim="editForm.guardianAddress" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pekerjaan Wali</label>
            <input v-model.trim="editForm.guardianOccupation" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" :disabled="saving" @click="saveStudent" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md disabled:opacity-50 cursor-pointer">
            {{ saving ? 'Menyimpan...' : 'Simpan Data' }}
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: PROMOTE -->
    <div
      v-if="activeModal === 'promote'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Kenaikan Kelas Massal</h2>
        <p class="font-body text-body-sm text-text-secondary">Pindahkan rombel siswa dari tahun ajaran sebelumnya ke tingkat berikutnya.</p>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Asal</label>
            <select v-model="promoteForm.source" class="w-full rounded-md border-border text-body-sm">
              <option>X IPA 1 (36 Siswa)</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Kelas Tujuan</label>
            <select v-model="promoteForm.target" class="w-full rounded-md border-border text-body-sm">
              <option>XI IPA 1</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="finishAction(`36 siswa berhasil dinaikkan ke ${promoteForm.target}`)" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Proses Kenaikan
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: TRANSFER -->
    <div
      v-if="activeModal === 'transfer'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h2 class="font-headline text-title-lg text-text-primary">Mutasi Siswa</h2>
        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pilih Siswa</label>
            <input type="text" placeholder="Ketik nama atau NIS..." class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Jenis Mutasi</label>
            <select class="w-full rounded-md border-border text-body-sm">
              <option>Mutasi Keluar (Pindah Sekolah)</option>
              <option>Pindah Rombel Internal</option>
            </select>
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="finishAction('Status mutasi siswa diperbarui')" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Simpan Mutasi
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md"
    >
      <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-accent shrink-0" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { FileSpreadsheet, ArrowUpCircle, ArrowRightLeft, Plus, Search, X, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { getSiswaList, updateSiswa, getSiswaDetail } from '../../services/api/siswa'
import { getKelasList, getClassStudents } from '../../services/api/kelas'
import { getGuruList } from '../../services/api/guru'

const totalStudentsFormatted = ref('0')
const currentPage = ref(1)
const activeModal = ref(null)
const selectedStudent = ref(null)
const loading = ref(false)
const saving = ref(false)
const errorMessage = ref('')

const searchQuery = ref('')
const classFilter = ref('ALL')
const statusFilter = ref('ALL')
const cohortFilter = ref('ALL')

const promoteForm = ref({
  source: 'X IPA 1 (36 Siswa)',
  target: 'XI IPA 1',
})

const students = ref([])
const classesList = ref([])
const teachersList = ref([])
const studentClassMap = ref({})
const toast = ref({ visible: false, message: '' })

const editForm = ref({
  id: '',
  name: '',
  nisn: '',
  gender: 'L',
  status: 'active',
  tanggal_lahir: '',
  birthPlace: '',
  religion: 'Islam',
  childOrder: '',
  familyStatus: 'Anak Kandung',
  address: '',
  phone: '',
  fatherName: '',
  motherName: '',
  fatherOccupation: '',
  motherOccupation: '',
  parentPhone: '',
  guardianName: '',
  guardianAddress: '',
  guardianOccupation: '',
})

function cleanText(val) {
  if (val === null || val === undefined) return ''
  const str = String(val).trim()
  return str === '-' ? '' : str
}

function normalizeBirthCode(val) {
  const digits = String(val || '').replace(/\D/g, '')
  if (digits.length === 6) return digits
  if (digits.length === 8) {
    return `${digits.slice(0, 4)}${digits.slice(6, 8)}`
  }
  return ''
}

function extractList(res) {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  if (Array.isArray(res?.students)) return res.students
  if (Array.isArray(res?.result)) return res.result
  return []
}

async function buildStudentClassMap(classes = []) {
  const map = {}
  const teacherById = new Map(
    teachersList.value.map((t) => [String(t.id || t._id || ''), cleanText(t.name || t.nama)])
  )

  const chunkSize = 6
  for (let i = 0; i < classes.length; i += chunkSize) {
    const batch = classes.slice(i, i + chunkSize)
    await Promise.all(
      batch.map(async (cls) => {
        const classId = cls.id || cls._id
        if (!classId) return

        const className = cleanText(cls.name || cls.nama) || 'Kelas'
        const homeroomName =
          cleanText(cls.homeroomTeacher?.name || cls.homeroomTeacher?.nama) ||
          cleanText(teacherById.get(String(cls.homeroomTeacherId || ''))) ||
          'Belum Ditugaskan'

        try {
          const res = await getClassStudents(classId)
          const members = extractList(res)
          for (const m of members) {
            const sid = String(m.id || m._id || m.studentId || '')
            if (!sid) continue
            if (!map[sid]) {
              map[sid] = {
                className,
                homeroomTeacherName: homeroomName,
              }
            }
          }
        } catch {
          // Abaikan kegagalan per-kelas agar tabel tetap tampil
        }
      })
    )
  }

  studentClassMap.value = map
}

const loadClassesAndTeachers = async () => {
  try {
    const [kRes, gRes] = await Promise.all([
      getKelasList({ limit: 100 }).catch(() => []),
      getGuruList({ limit: 100 }).catch(() => []),
    ])
    classesList.value = extractList(kRes)
    teachersList.value = extractList(gRes)
    await buildStudentClassMap(classesList.value)
  } catch (e) {
    console.error('Gagal memuat kelas/guru:', e)
  }
}

function resolveStudentData(s = {}) {
  const sid = String(s.id || s._id || '')
  const mappedEnrollment = sid ? studentClassMap.value[sid] : null

  const parents = s.parents && typeof s.parents === 'object' ? s.parents : {}
  const guardian = s.guardian && typeof s.guardian === 'object' ? s.guardian : {}

  const fatherName = cleanText(parents.fatherName || s.nama_ayah)
  const motherName = cleanText(parents.motherName || s.nama_ibu)
  const guardianName = cleanText(guardian.name || (typeof s.guardian === 'string' ? s.guardian : '') || s.wali)

  let gName = '—'
  if (guardianName) {
    gName = guardianName
  } else if (fatherName) {
    gName = fatherName
  } else if (motherName) {
    gName = `Ibu: ${motherName}`
  }

  const gPhone = cleanText(
    guardian.phone || parents.phone || parents.hp || parents.fatherPhone || s.phone || s.hp_wali
  )

  let className = cleanText(
    mappedEnrollment?.className ||
      s.class?.name ||
      s.kelas?.name ||
      s.kelasName ||
      s.className ||
      s.admission?.className
  )
  let homeroomTeacherName = cleanText(
    mappedEnrollment?.homeroomTeacherName ||
      s.class?.homeroomTeacher?.name ||
      s.kelas?.homeroomTeacher?.name ||
      s.homeroomTeacher
  )

  if (!className && s.classId && typeof s.classId === 'object') {
    className = cleanText(s.classId.name || s.classId.nama)
    homeroomTeacherName = cleanText(s.classId.homeroomTeacher?.name || s.classId.homeroomTeacher?.nama || homeroomTeacherName)
  }

  const targetClassId = typeof s.classId === 'object'
    ? (s.classId?.id || s.classId?._id)
    : (s.classId || s.class_id)

  if (targetClassId && classesList.value.length > 0) {
    const foundC = classesList.value.find(
      (c) => String(c.id || c._id) === String(targetClassId)
    )
    if (foundC) {
      if (!className) className = cleanText(foundC.name || foundC.nama)
      const tchId = foundC.homeroomTeacherId || foundC.homeroomTeacher?.id || foundC.homeroomTeacher?._id
      if (!homeroomTeacherName && tchId && teachersList.value.length > 0) {
        const foundT = teachersList.value.find(
          (t) => String(t.id || t._id) === String(tchId)
        )
        if (foundT) homeroomTeacherName = cleanText(foundT.name || foundT.nama)
      }
    }
  }

  if (!className) className = 'Belum Ditugaskan'
  if (!homeroomTeacherName) homeroomTeacherName = 'Belum Ditugaskan'

  const pe = s.previousEducation
  let prevEdu = '—'
  if (pe && typeof pe === 'object') {
    const school = cleanText(pe.schoolName || pe.sekolah) || 'SMP'
    const year = cleanText(pe.certificateYear || pe.graduationYear || pe.tahun)
    prevEdu = year ? `${school} (${year})` : school
  } else if (typeof pe === 'string' && cleanText(pe)) {
    prevEdu = cleanText(pe)
  }

  const rawStatus = s.status === 'inactive' ? 'inactive' : 'active'
  const birthPlace = cleanText(s.birthPlace || s.tempat_lahir)
  const birthCode = cleanText(s.tanggal_lahir)
  const religion = cleanText(s.religion || s.agama) || '—'
  const childOrder = s.childOrder ?? '—'
  const familyStatus = cleanText(s.familyStatus) || '—'
  const address = cleanText(s.address || s.alamat) || '—'

  return {
    id: sid,
    name: cleanText(s.name || s.nama) || 'Tanpa Nama',
    nisn: cleanText(s.nisn) || '-',
    gender: s.gender === 'L' ? 'Laki-laki' : (s.gender === 'P' ? 'Perempuan' : (cleanText(s.gender) || 'L')),
    status: rawStatus,
    statusLabel: rawStatus === 'active' ? 'Aktif' : 'Tidak Aktif',
    kelas: className,
    homeroomTeacher: homeroomTeacherName,
    birthPlace,
    birth: birthPlace && birthCode ? `${birthPlace}, ${birthCode}` : (birthPlace || birthCode || '—'),
    religion,
    childOrder,
    familyStatus,
    address,
    fatherName: fatherName || '—',
    motherName: motherName || '—',
    guardian: gName,
    guardianPhone: gPhone,
    previousEdu: prevEdu,
    initials: String(s.name || s.nama || 'S')
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0] || '')
      .join('')
      .slice(0, 2)
      .toUpperCase(),
    variant: 'primary',
    raw: s,
  }
}

let toastTimer = null
const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const loadStudents = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    await loadClassesAndTeachers()
    const params = {
      page: currentPage.value,
      limit: 100,
    }
    if (searchQuery.value) params.search = searchQuery.value
    if (statusFilter.value !== 'ALL') params.status = statusFilter.value

    const res = await getSiswaList(params)
    const list = extractList(res)
    let mapped = list.map((s) => resolveStudentData(s))

    if (classFilter.value !== 'ALL') {
      mapped = mapped.filter((item) => item.kelas === classFilter.value)
    }

    if (cohortFilter.value !== 'ALL') {
      mapped = mapped.filter((item) => {
        const accepted = String(item.raw?.admission?.acceptedDate || item.raw?.createdAt || '')
        return accepted.startsWith(cohortFilter.value)
      })
    }

    students.value = mapped
    const metaTotal = res?.meta?.total ?? res?.total
    totalStudentsFormatted.value = Number(metaTotal ?? list.length).toLocaleString('id-ID')
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data siswa.'
    students.value = []
    totalStudentsFormatted.value = '0'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStudents()
})

let isResettingPage = false

watch([searchQuery, classFilter, statusFilter, cohortFilter], () => {
  if (currentPage.value !== 1) {
    isResettingPage = true
    currentPage.value = 1
  }
  loadStudents()
})

watch(currentPage, () => {
  if (isResettingPage) {
    isResettingPage = false
    return
  }
  loadStudents()
})

const filteredStudents = computed(() => students.value)

const avatarClass = () => 'bg-primary/10 text-primary'
const statusClass = (status) =>
  status === 'active' ? 'bg-success-soft text-on-success-soft' : 'bg-surface-subtle text-on-surface-subtle'

const openDetail = (student) => {
  selectedStudent.value = student
  activeModal.value = 'detail'
}

const openEdit = (student) => {
  selectedStudent.value = student
  const raw = student.raw || {}
  const parents = raw.parents || {}
  const guardian = raw.guardian || {}

  editForm.value = {
    id: student.id,
    name: student.name,
    nisn: student.nisn === '-' ? '' : student.nisn,
    gender: raw.gender === 'P' ? 'P' : 'L',
    status: student.status === 'inactive' ? 'inactive' : 'active',
    tanggal_lahir: normalizeBirthCode(raw.tanggal_lahir),
    birthPlace: cleanText(raw.birthPlace || raw.tempat_lahir),
    religion: cleanText(raw.religion || raw.agama) || 'Islam',
    childOrder: raw.childOrder ? String(raw.childOrder) : '',
    familyStatus: cleanText(raw.familyStatus) || 'Anak Kandung',
    address: cleanText(raw.address || raw.alamat),
    phone: cleanText(raw.phone),
    fatherName: cleanText(parents.fatherName || raw.nama_ayah),
    motherName: cleanText(parents.motherName || raw.nama_ibu),
    fatherOccupation: cleanText(parents.fatherOccupation),
    motherOccupation: cleanText(parents.motherOccupation),
    parentPhone: cleanText(parents.phone || guardian.phone || raw.hp_wali),
    guardianName: cleanText(guardian.name || raw.wali),
    guardianAddress: cleanText(guardian.address),
    guardianOccupation: cleanText(guardian.occupation),
  }
  activeModal.value = 'form'
}

const closeModal = () => {
  activeModal.value = null
  selectedStudent.value = null
}

async function saveStudent() {
  if (!editForm.value.id) return
  const birthCode = normalizeBirthCode(editForm.value.tanggal_lahir)
  if (!birthCode) {
    showToast('tanggal_lahir wajib 6 digit angka (ddmmyy).')
    return
  }

  saving.value = true
  try {
    const childOrderNum = Number(editForm.value.childOrder)
    const payload = {
      nisn: editForm.value.nisn,
      name: editForm.value.name,
      gender: editForm.value.gender,
      status: editForm.value.status,
      tanggal_lahir: birthCode,
      birthPlace: editForm.value.birthPlace || null,
      religion: editForm.value.religion || null,
      childOrder: Number.isFinite(childOrderNum) && childOrderNum > 0 ? childOrderNum : null,
      familyStatus: editForm.value.familyStatus || null,
      address: editForm.value.address || null,
      phone: editForm.value.phone || null,
      parents: {
        fatherName: editForm.value.fatherName || '',
        motherName: editForm.value.motherName || '',
        fatherOccupation: editForm.value.fatherOccupation || '',
        motherOccupation: editForm.value.motherOccupation || '',
        address: editForm.value.address || '',
        phone: editForm.value.parentPhone || editForm.value.phone || '',
      },
      guardian: {
        name: editForm.value.guardianName || '',
        address: editForm.value.guardianAddress || '',
        occupation: editForm.value.guardianOccupation || '',
      },
    }

    await updateSiswa(editForm.value.id, payload)
    showToast('Data siswa berhasil diperbarui.')
    closeModal()

    const updatedRes = await getSiswaDetail(editForm.value.id).catch(() => null)
    const updatedRaw = updatedRes?.data || updatedRes
    if (updatedRaw && typeof updatedRaw === 'object') {
      selectedStudent.value = resolveStudentData(updatedRaw)
    }
    await loadStudents()
  } catch (err) {
    showToast(err?.message || 'Gagal memperbarui siswa.')
  } finally {
    saving.value = false
  }
}

const finishAction = (msg) => {
  showToast(msg)
  closeModal()
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>