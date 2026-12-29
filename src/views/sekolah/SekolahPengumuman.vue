<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Header Modul & Tombol Buat -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Sistem Pengumuman Terpusat</h1>
        <p class="font-body text-body-sm text-text-secondary">{{ roleConfig.hint }}</p>
      </div>
      <button
        type="button"
        @click="activeTab = 'buat'"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-on-primary-soft text-on-primary font-label text-label-md shadow-sm cursor-pointer self-start transition-colors"
      >
        <Plus class="w-4 h-4" aria-hidden="true" />
        <span>Buat Pengumuman</span>
      </button>
    </div>

    <!-- Tab Strip -->
    <div class="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface-subtle border border-border self-start">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="activeTab = tab.id"
        :class="activeTab === tab.id
          ? 'bg-surface text-text-primary shadow-sm'
          : 'text-on-surface-subtle hover:text-text-primary'"
        class="px-3 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- TAB 1: DAFTAR PENGUMUMAN -->
    <section v-if="activeTab === 'daftar'" class="flex flex-col gap-gutter-md">
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div class="flex flex-1 flex-wrap items-center gap-2">
          <div class="relative flex-1 min-w-[200px] max-w-sm">
            <Search class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              v-model.trim="searchQuery"
              type="search"
              placeholder="Cari judul pengumuman..."
              class="w-full pl-9 pr-3 py-2 rounded-md border-border bg-background font-body text-body-sm"
            >
          </div>
          <select v-model="statusFilter" aria-label="Filter status" class="rounded-md border-border bg-background font-body text-body-sm py-2">
            <option value="ALL">Semua Status</option>
            <option value="Terbit">Terbit</option>
            <option value="Terjadwal">Terjadwal</option>
            <option value="Draft">Draft</option>
            <option value="Arsip">Arsip</option>
          </select>
          <select v-model="senderFilter" aria-label="Filter pengirim" class="rounded-md border-border bg-background font-body text-body-sm py-2">
            <option value="ALL">Semua Pengirim</option>
            <option value="Admin TU">Admin Sekolah / TU</option>
            <option value="Guru Mapel">Guru</option>
            <option value="Wali Kelas">Wali Kelas</option>
          </select>
        </div>
        <div class="flex items-center gap-1.5">
          <button
            type="button"
            @click="forceEmpty = false"
            :class="!forceEmpty ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-subtle text-on-surface-subtle'"
            class="px-2.5 py-1 rounded-sm font-label text-label-sm cursor-pointer"
          >
            Normal
          </button>
          <button
            type="button"
            @click="forceEmpty = true"
            :class="forceEmpty ? 'bg-primary-soft text-on-primary-soft' : 'bg-surface-subtle text-on-surface-subtle'"
            class="px-2.5 py-1 rounded-sm font-label text-label-sm cursor-pointer"
          >
            Empty
          </button>
        </div>
      </div>

      <div
        v-if="forceEmpty || filteredAnnouncements.length === 0"
        class="bg-surface border border-border rounded-xl p-gutter-xl text-center flex flex-col items-center gap-2"
      >
        <MegaphoneOff class="w-10 h-10 text-text-muted" aria-hidden="true" />
        <h2 class="font-headline text-title-md text-text-primary">Belum Ada Pengumuman yang Sesuai Filter</h2>
        <p class="font-body text-body-sm text-text-secondary">
          Ubah kata kunci pencarian atau buat pengumuman baru untuk dikirim ke kelas target.
        </p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <article
          v-for="item in filteredAnnouncements"
          :key="item.id"
          class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-3"
        >
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span :class="statusBadgeClass(item.status)" class="px-2.5 py-0.5 rounded-full font-label text-label-sm">
                {{ item.status }}
              </span>
              <span class="font-mono text-mono-sm text-text-secondary">{{ item.date }}</span>
            </div>
            <h2 class="font-headline text-title-md text-text-primary">{{ item.title }}</h2>
            <p class="font-body text-body-sm text-text-secondary">{{ item.excerpt }}</p>
          </div>
          <div class="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span :class="senderBadgeClass(item.sender)" class="px-2 py-0.5 rounded font-label text-label-sm">
                {{ item.sender }}
              </span>
              <span class="px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
                {{ item.target }}
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="openDetail(item)"
                class="font-label text-label-sm text-primary hover:underline cursor-pointer"
              >
                {{ item.status === 'Draft' ? 'Lanjutkan Edit' : 'Detail' }}
              </button>
              <button
                v-if="item.status !== 'Draft'"
                type="button"
                @click="activeTab = 'buat'"
                class="font-label text-label-sm text-text-secondary hover:text-text-primary cursor-pointer"
              >
                Edit
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- TAB 2: BUAT / EDIT PENGUMUMAN -->
    <section v-if="activeTab === 'buat'" class="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
      <form
        @submit.prevent="publishModalOpen = true"
        class="lg:col-span-2 bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Form Buat / Edit Pengumuman</h2>
          <span class="px-2.5 py-1 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">
            Pengirim Otomatis: <strong>{{ roleConfig.senderLabel }}</strong>
          </span>
        </div>

        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Judul Pengumuman</span>
          <input
            v-model="draftForm.title"
            type="text"
            class="rounded-md border-border font-body text-body-sm"
            placeholder="Masukkan judul pengumuman yang jelas"
          >
        </label>

        <div class="flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Isi Pengumuman (Rich Text Editor)</span>
          <div class="border border-border rounded-lg overflow-hidden">
            <div class="bg-surface-subtle border-b border-border px-3 py-2 flex flex-wrap items-center gap-2">
              <button type="button" @click="showToast('Format tebal diterapkan')" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer"><strong>B</strong></button>
              <button type="button" @click="showToast('Format miring diterapkan')" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm italic cursor-pointer">I</button>
              <button type="button" @click="showToast('Format garis bawah diterapkan')" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm underline cursor-pointer">U</button>
              <button type="button" @click="showToast('Daftar poin ditambahkan')" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer">• List</button>
              <button type="button" @click="showToast('Tautan disisipkan')" class="px-2 py-1 rounded bg-surface border border-border font-label text-label-sm cursor-pointer">Link</button>
            </div>
            <textarea
              v-model="draftForm.body"
              rows="5"
              class="w-full border-0 p-3 font-body text-body-sm focus:ring-0"
            ></textarea>
          </div>
        </div>

        <div class="flex flex-col gap-1.5">
          <span class="font-label text-label-sm text-text-primary">Lampiran File atau Gambar</span>
          <div class="border border-dashed border-border-strong rounded-lg p-4 bg-surface-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <Paperclip class="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <div>
                <p class="font-label text-label-sm text-text-primary">Surat_Edaran_Rapor_Ganjil_2026.pdf (420 KB)</p>
                <p class="font-body text-label-sm text-on-surface-subtle">Mendukung PDF, DOCX, JPG, PNG maksimal 10 MB</p>
              </div>
            </div>
            <button
              type="button"
              @click="showToast('File lampiran berhasil ditambahkan')"
              class="px-3 py-1.5 rounded-md bg-surface border border-border font-label text-label-sm cursor-pointer"
            >
              Unggah Lampiran
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Tanggal Publikasi</span>
            <input v-model="draftForm.publishDate" type="date" class="rounded-md border-border font-body text-body-sm">
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Waktu Publikasi</span>
            <input v-model="draftForm.publishTime" type="time" class="rounded-md border-border font-body text-body-sm">
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-sm text-text-primary">Tanggal Berakhir</span>
            <input v-model="draftForm.expireDate" type="date" class="rounded-md border-border font-body text-body-sm">
          </label>
        </div>

        <div class="pt-3 border-t border-border flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            @click="showToast('Pengumuman disimpan sebagai Draft')"
            class="px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-md cursor-pointer"
          >
            Simpan Draft
          </button>
          <button
            type="button"
            @click="showToast('Pengumuman dijadwalkan untuk publikasi otomatis')"
            class="px-4 py-2 rounded-md bg-warning-soft text-on-warning-soft font-label text-label-md cursor-pointer"
          >
            Jadwalkan
          </button>
          <button
            type="submit"
            class="px-4 py-2 rounded-md bg-primary hover:bg-on-primary-soft text-on-primary font-label text-label-md shadow-sm cursor-pointer"
          >
            Terbitkan Sekarang
          </button>
        </div>
      </form>

      <aside class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div>
          <h3 class="font-headline text-title-md text-text-primary">Pilih Target Penerima</h3>
          <p class="font-body text-body-sm text-text-secondary">{{ roleConfig.note }}</p>
        </div>

        <div class="flex flex-col gap-2">
          <label
            :class="[
              targetMode === 'umum' ? 'border-primary bg-primary-soft' : 'border-border bg-surface-subtle',
              !roleConfig.allowAll ? 'opacity-40 pointer-events-none' : '',
            ]"
            class="flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer"
          >
            <input v-model="targetMode" type="radio" value="umum" :disabled="!roleConfig.allowAll" class="text-primary focus:ring-primary">
            <span class="font-label text-label-sm text-text-primary">Pengumuman Umum Sekolah (Guru &amp; Siswa)</span>
          </label>
          <label
            :class="[
              targetMode === 'semua-kelas' ? 'border-primary bg-primary-soft' : 'border-border bg-surface-subtle',
              !roleConfig.allowAll ? 'opacity-40 pointer-events-none' : '',
            ]"
            class="flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer"
          >
            <input v-model="targetMode" type="radio" value="semua-kelas" :disabled="!roleConfig.allowAll" class="text-primary focus:ring-primary">
            <span class="font-label text-label-sm text-on-primary-soft">Semua Kelas (42 Rombel)</span>
          </label>
          <label
            :class="targetMode === 'pilih-kelas' ? 'border-primary bg-primary-soft' : 'border-border bg-surface'"
            class="flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer"
          >
            <input v-model="targetMode" type="radio" value="pilih-kelas" class="text-primary focus:ring-primary">
            <span class="font-label text-label-sm text-text-primary">Pilih Satu / Beberapa Kelas</span>
          </label>
        </div>

        <div class="flex flex-col gap-2">
          <span class="font-label text-label-sm text-text-secondary">Daftar Kelas (Multi-Select Checkbox)</span>
          <div class="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
            <label
              v-for="cls in classOptions"
              :key="cls"
              :class="selectedClasses.includes(cls) ? 'border-primary bg-primary-soft font-medium' : 'border-border'"
              class="flex items-center gap-2 p-2 rounded border text-body-sm cursor-pointer"
            >
              <input v-model="selectedClasses" type="checkbox" :value="cls" class="rounded text-primary">
              <span>{{ cls }}</span>
            </label>
          </div>
        </div>
      </aside>
    </section>

    <!-- TAB 3: DETAIL PENGUMUMAN -->
    <section v-if="activeTab === 'detail'" class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div class="flex items-center gap-2">
          <span :class="statusBadgeClass(selectedAnnouncement.status)" class="px-2.5 py-0.5 rounded-full font-label text-label-sm">
            {{ selectedAnnouncement.status }}
          </span>
          <span class="font-mono text-mono-sm text-text-secondary">Dipublikasikan {{ selectedAnnouncement.date }} WIB</span>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" @click="activeTab = 'buat'" class="px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm cursor-pointer">Edit</button>
          <button type="button" @click="showToast('Pengumuman dipindahkan ke Arsip')" class="px-3 py-1.5 rounded-md bg-surface-subtle text-on-surface-subtle border border-border font-label text-label-sm cursor-pointer">Arsipkan</button>
        </div>
      </div>
      <h2 class="font-headline text-headline-md text-text-primary">{{ selectedAnnouncement.title }}</h2>
      <p class="font-body text-body-md text-text-secondary">
        Pengirim: <strong class="text-text-primary">{{ selectedAnnouncement.author }}</strong> • Target: <strong class="text-text-primary">{{ selectedAnnouncement.target }}</strong>
      </p>
      <div class="p-4 rounded-lg bg-background border border-border font-body text-body-md text-text-primary leading-relaxed">
        {{ selectedAnnouncement.body }}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-surface-subtle border border-border">
        <div class="flex items-center gap-2.5">
          <FileText class="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <span class="font-label text-label-sm text-text-primary">Surat_Edaran_Rapor_Ganjil_2026.pdf (420 KB)</span>
        </div>
        <button type="button" @click="showToast('Mengunduh lampiran PDF...')" class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer">
          Unduh Lampiran
        </button>
      </div>
    </section>

    <!-- TAB 4: TERJADWAL -->
    <section v-if="activeTab === 'terjadwal'" class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
      <h2 class="font-headline text-title-lg text-text-primary">Pengumuman Terjadwal (Menunggu Waktu Publikasi)</h2>
      <div class="divide-y divide-border">
        <div class="py-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="font-label text-label-md text-text-primary">Informasi Libur Akhir Semester &amp; Awal Masuk Genap</p>
            <p class="font-body text-body-sm text-text-secondary">Jadwal Terbit: 24 Des 2026, 07:00 WIB • Target: Umum Sekolah</p>
          </div>
          <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
        </div>
        <div class="py-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p class="font-label text-label-md text-text-primary">Pendaftaran Ekstrakurikuler Semester Genap</p>
            <p class="font-body text-body-sm text-text-secondary">Jadwal Terbit: 04 Jan 2027, 08:00 WIB • Target: Kelas X &amp; XI</p>
          </div>
          <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Terjadwal</span>
        </div>
      </div>
    </section>

    <!-- TAB 5: RIWAYAT -->
    <section v-if="activeTab === 'riwayat'" class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
      <h2 class="font-headline text-title-lg text-text-primary">Riwayat Pengumuman Terkirim</h2>
      <p class="font-body text-body-sm text-text-secondary">Log pengumuman yang pernah diterbitkan oleh Admin TU, Guru, dan Wali Kelas.</p>
      <div class="divide-y divide-border font-body text-body-sm">
        <div class="py-3 flex flex-wrap items-center justify-between gap-2">
          <span>22 Des 2026 — Jadwal Pembagian Rapor Semester Ganjil</span>
          <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
        </div>
        <div class="py-3 flex flex-wrap items-center justify-between gap-2">
          <span>21 Des 2026 — Remedial Matematika Wajib (X IPA 1, X IPA 3)</span>
          <span class="px-2 py-0.5 rounded-full bg-success-soft text-on-success-soft font-label text-label-sm">Terbit</span>
        </div>
      </div>
    </section>

    <!-- TAB 6: ARSIP -->
    <section v-if="activeTab === 'arsip'" class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm flex flex-col gap-3">
      <h2 class="font-headline text-title-lg text-text-primary">Arsip Pengumuman Lama</h2>
      <div class="py-3 flex flex-wrap items-center justify-between gap-2 border-t border-border font-body text-body-sm">
        <span>01 Des 2026 — Tata Tertib Pelaksanaan UAS Semester Ganjil</span>
        <span class="px-2.5 py-0.5 rounded-full bg-surface-subtle text-on-surface-subtle font-label text-label-sm">Arsip</span>
      </div>
    </section>

    <!-- TAB 7: STATISTIK & DIBACA -->
    <section v-if="activeTab === 'statistik'" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Total Penerima Target</span>
        <p class="font-headline text-headline-lg text-text-primary tabular-nums mt-1">1.428 Siswa</p>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Sudah Membaca</span>
        <p class="font-headline text-headline-lg text-success tabular-nums mt-1">1.304 (91,3%)</p>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
        <span class="font-label text-label-sm text-text-secondary">Belum Membaca</span>
        <p class="font-headline text-headline-lg text-warning tabular-nums mt-1">124 Siswa</p>
      </article>
    </section>

    <!-- Confirmation Modal -->
    <div
      v-if="publishModalOpen"
      class="fixed inset-0 z-50 bg-secondary/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-surface border border-border rounded-xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <h3 class="font-headline text-title-md text-text-primary">Terbitkan Pengumuman Sekarang?</h3>
        <p class="font-body text-body-sm text-text-secondary">
          Pengumuman akan langsung muncul pada notifikasi lonceng dan halaman pengumuman penerima yang dituju.
        </p>
        <div class="flex justify-end gap-2">
          <button
            type="button"
            @click="publishModalOpen = false"
            class="px-4 py-2 rounded-md bg-surface-subtle text-on-surface-subtle font-label text-label-sm cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            @click="confirmPublish"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
          >
            Ya, Terbitkan
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 bg-secondary text-on-secondary px-4 py-3 rounded-lg shadow-lg flex items-center gap-2.5 font-label text-label-sm"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onBeforeUnmount } from 'vue'
import { Plus, Search, MegaphoneOff, Paperclip, FileText, CheckCircle2 } from 'lucide-vue-next'

const tabs = [
  { id: 'daftar', label: 'Daftar Pengumuman' },
  { id: 'buat', label: 'Buat / Edit' },
  { id: 'detail', label: 'Detail' },
  { id: 'terjadwal', label: 'Terjadwal (2)' },
  { id: 'riwayat', label: 'Riwayat' },
  { id: 'arsip', label: 'Arsip' },
  { id: 'statistik', label: 'Statistik & Dibaca' },
]

const roleConfig = {
  senderLabel: 'Rina Wulandari (Admin TU)',
  hint: 'Hak akses Admin Sekolah / TU: Dapat mengirim ke semua kelas, kelas tertentu, atau pengumuman umum sekolah.',
  note: 'Admin TU dapat memilih semua kelas, umum sekolah, atau multi-kelas tertentu.',
  allowAll: true,
}

const activeTab = ref('daftar')
const searchQuery = ref('')
const statusFilter = ref('ALL')
const senderFilter = ref('ALL')
const forceEmpty = ref(false)
const publishModalOpen = ref(false)

const announcements = ref([
  {
    id: 1,
    status: 'Terbit',
    date: '22 Des 2026 • 08:00',
    title: 'Jadwal Pembagian Rapor Semester Ganjil 2026/2027',
    excerpt: 'Pembagian rapor dilaksanakan Sabtu, 26 Desember 2026 pukul 08:30 WIB bersama wali murid di kelas masing-masing.',
    body: 'Yth. Bapak/Ibu Guru dan seluruh Siswa SMA Negeri 1 Nusantara, bersama ini kami sampaikan bahwa pembagian rapor Semester Ganjil Tahun Ajaran 2026/2027 akan dilaksanakan pada hari Sabtu, 26 Desember 2026 pukul 08:30 WIB di ruang kelas masing-masing bersama wali murid.',
    author: 'Rina Wulandari, S.Kom (Admin Sekolah / TU)',
    sender: 'Admin TU',
    target: 'Semua Kelas',
  },
  {
    id: 2,
    status: 'Terjadwal',
    date: '24 Des 2026 • 07:00',
    title: 'Informasi Libur Akhir Semester & Awal Masuk Genap',
    excerpt: 'Libur semester dimulai 28 Desember 2026 hingga 10 Januari 2027. Kegiatan belajar aktif kembali 11 Januari 2027.',
    body: 'Libur akhir semester ganjil dimulai 28 Desember 2026 hingga 10 Januari 2027. Kegiatan belajar mengajar Semester Genap aktif kembali pada Senin, 11 Januari 2027.',
    author: 'Rina Wulandari, S.Kom (Admin Sekolah / TU)',
    sender: 'Admin TU',
    target: 'Umum Sekolah',
  },
  {
    id: 3,
    status: 'Terbit',
    date: '21 Des 2026 • 13:15',
    title: 'Remedial Matematika Wajib Bab Matriks & Transformasi',
    excerpt: 'Siswa yang nilainya di bawah KKM 75 wajib mengikuti sesi remedial di Ruang 204 hari Rabu pukul 14:00 WIB.',
    body: 'Siswa yang nilainya di bawah KKM 75 pada materi Matriks & Transformasi wajib mengikuti sesi remedial di Ruang 204 hari Rabu pukul 14:00 WIB.',
    author: 'Ratna Dewi, S.Pd. (Guru Mapel)',
    sender: 'Guru Mapel',
    target: 'X IPA 1, X IPA 3',
  },
  {
    id: 4,
    status: 'Draft',
    date: 'Disimpan 22 Des',
    title: 'Persiapan Piket Kebersihan & Dekorasi Kelas XI IPA 2',
    excerpt: 'Draf pengumuman khusus siswa XI IPA 2 terkait persiapan ruang kelas sebelum kedatangan wali murid.',
    body: 'Draf pengumuman khusus siswa XI IPA 2 terkait persiapan ruang kelas sebelum kedatangan wali murid.',
    author: 'Ratna Dewi, S.Pd. (Wali Kelas XI IPA 2)',
    sender: 'Wali Kelas',
    target: 'XI IPA 2',
  },
])

const selectedAnnouncement = ref(announcements.value[0])

const draftForm = ref({
  title: 'Jadwal Pembagian Rapor Semester Ganjil 2026/2027',
  body: 'Yth. Bapak/Ibu Guru dan seluruh Siswa SMA Negeri 1 Nusantara, bersama ini kami sampaikan bahwa pembagian rapor Semester Ganjil Tahun Ajaran 2026/2027 akan dilaksanakan pada hari Sabtu, 26 Desember 2026 pukul 08:30 WIB di ruang kelas masing-masing.',
  publishDate: '2026-12-22',
  publishTime: '08:00',
  expireDate: '2027-01-10',
})

const targetMode = ref('semua-kelas')
const classOptions = ['X IPA 1', 'X IPA 2', 'X IPA 3', 'XI IPA 1', 'XI IPA 2', 'XI IPS 1', 'XII IPA 1', 'XII IPS 2']
const selectedClasses = ref(['X IPA 1', 'X IPA 3', 'XI IPA 2'])

const filteredAnnouncements = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return announcements.value.filter((item) => {
    if (statusFilter.value !== 'ALL' && item.status !== statusFilter.value) return false
    if (senderFilter.value !== 'ALL' && item.sender !== senderFilter.value) return false
    if (!q) return true
    return item.title.toLowerCase().includes(q) || item.excerpt.toLowerCase().includes(q)
  })
})

const statusBadgeClass = (status) => {
  if (status === 'Terbit') return 'bg-success-soft text-on-success-soft'
  if (status === 'Terjadwal') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

const senderBadgeClass = (sender) => {
  if (sender === 'Admin TU') return 'bg-primary-soft text-on-primary-soft'
  if (sender === 'Guru Mapel') return 'bg-accent-soft text-on-accent-soft'
  return 'bg-surface-subtle text-on-surface-subtle'
}

const openDetail = (item) => {
  selectedAnnouncement.value = item
  activeTab.value = 'detail'
}

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 3000)
}

const confirmPublish = () => {
  publishModalOpen.value = false
  const targetLabel =
    targetMode.value === 'umum'
      ? 'Umum Sekolah'
      : targetMode.value === 'semua-kelas'
        ? 'Semua Kelas'
        : selectedClasses.value.join(', ') || 'Kelas Terpilih'

  const newItem = {
    id: Date.now(),
    status: 'Terbit',
    date: `${draftForm.value.publishDate} • ${draftForm.value.publishTime}`,
    title: draftForm.value.title || 'Pengumuman Baru',
    excerpt: draftForm.value.body.slice(0, 120),
    body: draftForm.value.body,
    author: `${roleConfig.senderLabel} (Admin Sekolah / TU)`,
    sender: 'Admin TU',
    target: targetLabel,
  }
  announcements.value.unshift(newItem)
  selectedAnnouncement.value = newItem
  activeTab.value = 'daftar'
  showToast('Pengumuman berhasil diterbitkan ke penerima target')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>