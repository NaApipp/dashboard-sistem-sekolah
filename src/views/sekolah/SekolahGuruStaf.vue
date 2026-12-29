<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Direktori Guru &amp; Staf</h1>
        <p class="font-body text-body-md text-text-secondary">
          78 guru pengajar dan 16 tenaga kependidikan aktif di SMA Negeri 1 Nusantara.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <router-link
          :to="tenantPath('/sekolah/impor-excel#guru')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary transition-colors"
        >
          <FileSpreadsheet aria-hidden="true" class="w-4 h-4 text-primary" />
          <span>Impor Excel (.xlsx)</span>
        </router-link>
        <router-link
          :to="tenantPath('/sekolah/guru/tambah')"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md transition-colors"
        >
          <Plus aria-hidden="true" class="w-4 h-4" />
          <span>Tambah Guru / Staf</span>
        </router-link>
      </div>
    </div>

    <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
      <input
        v-model.trim="searchQuery"
        type="text"
        placeholder="Cari nama, NIP, atau NUPTK..."
        class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
      >
      <select v-model="roleFilter" aria-label="Filter Jabatan" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Jabatan</option>
        <option value="Guru Mata Pelajaran">Guru Mata Pelajaran</option>
        <option value="Wali Kelas">Wali Kelas</option>
        <option value="Staf Tata Usaha">Staf Tata Usaha</option>
      </select>
      <select v-model="statusFilter" aria-label="Filter Status Kepegawaian" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
        <option value="ALL">Semua Status</option>
        <option value="ASN">ASN / PNS</option>
        <option value="PPPK">PPPK</option>
        <option value="Yayasan">Guru Tetap Yayasan</option>
      </select>
    </div>

    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Pendidik / Staf</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">NIP / NUPTK</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Bidang / Mapel</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Beban Jam</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-for="staff in filteredStaff" :key="staff.id" class="hover:bg-surface-subtle/50 transition-colors">
              <td class="px-4 py-3 font-medium text-text-primary">{{ staff.name }}</td>
              <td class="px-4 py-3 font-mono text-mono-sm tabular-nums">{{ staff.nip }}</td>
              <td class="px-4 py-3">{{ staff.subject }}</td>
              <td class="px-4 py-3 tabular-nums">{{ staff.hours }}</td>
              <td class="px-4 py-3">
                <span :class="badgeClass(staff.badgeVariant)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                  {{ staff.statusLabel }}
                </span>
              </td>
              <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                <button type="button" @click="openDetail(staff)" class="font-label text-label-sm text-primary hover:underline cursor-pointer">
                  Detail
                </button>
                <button type="button" @click="openEdit(staff)" class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer">
                  Edit
                </button>
              </td>
            </tr>
            <tr v-if="filteredStaff.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada data guru atau staf yang sesuai dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- MODAL: GURU DETAIL -->
    <div
      v-if="activeModal === 'detail' && selectedStaff"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">{{ selectedStaff.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">NIP {{ selectedStaff.nip }} • {{ selectedStaff.subject }}</p>
          </div>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body text-body-sm">
          <div><dt class="text-text-secondary">Jabatan Tambahan</dt><dd class="font-medium text-text-primary">{{ selectedStaff.extraRole }}</dd></div>
          <div><dt class="text-text-secondary">Beban Mengajar</dt><dd class="font-medium text-text-primary">{{ selectedStaff.hours }} / Minggu</dd></div>
          <div><dt class="text-text-secondary">Email</dt><dd class="font-mono text-mono-sm text-text-primary">{{ selectedStaff.email }}</dd></div>
          <div><dt class="text-text-secondary">Sertifikasi</dt><dd class="text-success font-medium">{{ selectedStaff.certification }}</dd></div>
        </dl>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Tutup</button>
        </div>
      </div>
    </div>

    <!-- MODAL: ADD / EDIT GURU -->
    <div
      v-if="activeModal === 'form'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Tambah / Edit Guru &amp; Staf</h2>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 text-text-secondary hover:bg-surface-subtle rounded-md cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nama &amp; Gelar *</label>
            <input v-model="editForm.name" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">NIP / NUPTK</label>
            <input v-model="editForm.nip" type="text" class="w-full rounded-md border-border font-mono text-body-sm">
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Status Kepegawaian</label>
            <select v-model="editForm.statusType" class="w-full rounded-md border-border text-body-sm">
              <option value="ASN">ASN / PNS</option>
              <option value="PPPK">PPPK</option>
              <option value="Yayasan">Honorer / Yayasan</option>
            </select>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Mata Pelajaran Utama</label>
            <input v-model="editForm.subject" type="text" class="w-full rounded-md border-border text-body-sm">
          </div>
        </div>
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button type="button" @click="saveStaff" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Simpan</button>
        </div>
      </div>
    </div>

    <!-- MODAL: IMPORT GURU -->
    <div
      v-if="activeModal === 'import'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Impor Data Guru &amp; Staf (CSV)</h2>
          <button type="button" @click="closeModal" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <p class="font-body text-body-sm text-text-secondary">
          Unggah berkas CSV/Excel Dapodik GTK. Pastikan kolom <strong class="text-text-primary">NIP</strong> &amp; <strong class="text-text-primary">Tanggal Lahir (DDMMYYYY)</strong> terisi untuk pembuatan akun guru massal.
        </p>
        <div class="p-4 rounded-xl border-2 border-dashed border-border text-center font-body text-body-sm text-text-secondary">
          Seret berkas .csv / .xlsx ke sini atau klik untuk memilih
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <router-link :to="tenantPath('/sekolah/kelola-akun')" class="font-label text-label-sm text-primary hover:underline">
            Buka Kelola Akun Massal →
          </router-link>
          <div class="flex items-center gap-2">
            <button type="button" @click="finishAction('Mengunduh template_impor_guru.csv')" class="px-3 py-2 rounded-md border border-border font-label text-label-sm cursor-pointer">
              Template CSV
            </button>
            <button type="button" @click="finishAction('Impor data guru selesai: 3 guru baru siap dibuatkan akun')" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">
              Mulai Impor
            </button>
          </div>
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
import { FileSpreadsheet, Plus, X, CheckCircle2 } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
import { getGuruList, updateGuru } from '../../services/api/guru'

const searchQuery = ref('')
const roleFilter = ref('ALL')
const statusFilter = ref('ALL')
const activeModal = ref(null)
const selectedStaff = ref(null)
const loading = ref(false)
const errorMessage = ref('')

const staffList = ref([])

const editForm = ref({
  id: null,
  name: '',
  nip: '',
  statusType: 'ASN',
  subject: '',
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

const loadStaff = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const params = {}
    if (searchQuery.value) params.search = searchQuery.value
    const res = await getGuruList(params)
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    staffList.value = list.map(g => ({
      id: g.id,
      name: g.name || g.nama || 'Tanpa Nama',
      nip: g.nip || '—',
      subject: g.subject || g.mapel || (g.subjects?.[0]?.name) || 'Umum',
      roleType: 'Guru Mata Pelajaran',
      statusType: 'ASN',
      hours: '24 JP/mgg',
      statusLabel: 'ASN / PNS',
      badgeVariant: 'success',
      extraRole: g.extraRole || 'Guru Pengajar',
      email: g.email || '-',
      certification: g.certification || 'Sertifikasi Nasional',
      raw: g,
    }))
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data guru.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStaff()
})

watch(searchQuery, () => {
  loadStaff()
})

const filteredStaff = computed(() => staffList.value)

const badgeClass = (variant) => 'bg-success-soft text-on-success-soft'

const closeModal = () => {
  activeModal.value = null
  selectedStaff.value = null
}

const openDetail = (staff) => {
  selectedStaff.value = staff
  activeModal.value = 'detail'
}

const openEdit = (staff) => {
  selectedStaff.value = staff
  editForm.value = {
    id: staff.id,
    name: staff.name,
    nip: staff.nip,
    statusType: 'ASN',
    subject: staff.subject,
  }
  activeModal.value = 'form'
}

async function saveStaff() {
  if (!editForm.value.id) return
  try {
    await updateGuru(editForm.value.id, {
      name: editForm.value.name,
      nip: editForm.value.nip,
    })
    showToast('Data guru berhasil diperbarui.')
    closeModal()
    loadStaff()
  } catch (err) {
    showToast(err?.message || 'Gagal memperbarui guru.')
  }
}

const finishAction = (message) => {
  closeModal()
  showToast(message)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>