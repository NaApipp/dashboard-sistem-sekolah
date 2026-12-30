<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">
          Rapor Digital &amp; Leger Nilai
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Monitoring rapor per rombel, pengaturan pengesahan, aktivasi mode ke wali kelas, dan cetak leger.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
        <button
          type="button"
          @click="openSettingsModal"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer transition-colors"
        >
          <Settings class="w-4 h-4" aria-hidden="true" />
          <span>Pengaturan Pengesahan</span>
        </button>
        <button
          type="button"
          :disabled="sendingNotify || rows.length === 0"
          @click="openNotifyModal"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer transition-colors disabled:opacity-50"
        >
          <Send class="w-4 h-4" aria-hidden="true" />
          <span>{{ sendingNotify ? 'Mengirim...' : 'Kirim Notif Mode ke Wali Kelas' }}</span>
        </button>
        <button
          type="button"
          :disabled="loading || filteredRows.length === 0"
          @click="printBatchLeger"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer transition-colors disabled:opacity-50"
        >
          <Printer class="w-4 h-4" aria-hidden="true" />
          <span>Cetak Leger Rombel</span>
        </button>
      </div>
    </div>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/30 bg-error/10 text-error font-body text-body-sm print:hidden"
    >
      {{ errorMessage }}
    </div>

    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-3 print:hidden">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="setReportMode('semester')"
          :aria-pressed="reportType === 'semester'"
          :class="reportType === 'semester' ? 'bg-secondary text-on-secondary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3.5 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
        >
          Rapor Semesteran
        </button>
        <button
          type="button"
          @click="setReportMode('promotion')"
          :aria-pressed="reportType === 'promotion'"
          :class="reportType === 'promotion' ? 'bg-secondary text-on-secondary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3.5 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
        >
          Rapor Kenaikan Kelas
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="statusFilter = 'all'"
          :class="statusFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Semua ({{ rows.length }})
        </button>
        <button
          type="button"
          @click="statusFilter = 'Siap Terbit'"
          :class="statusFilter === 'Siap Terbit' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Siap Terbit
        </button>
        <button
          type="button"
          @click="statusFilter = 'Menunggu Nilai'"
          :class="statusFilter === 'Menunggu Nilai' ? 'bg-primary text-on-primary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3 py-1.5 rounded-full font-label text-label-sm cursor-pointer transition-colors"
        >
          Menunggu Nilai
        </button>
      </div>
    </section>

    <article class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden print:hidden">
      <div class="px-4 py-2.5 border-b border-border bg-surface-subtle/40 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-3">
          <span class="font-label text-label-sm text-text-secondary">
            Jenis Dokumen: <strong class="text-text-primary">{{ reportType === 'promotion' ? 'Rapor Kenaikan Kelas / Kelulusan' : 'Rapor Semesteran' }}</strong>
          </span>
          <span v-if="lastNotifiedInfo" class="font-body text-body-xs text-text-secondary">
            • {{ lastNotifiedInfo }}
          </span>
        </div>
        <span class="font-label text-label-sm text-text-secondary tabular-nums">
          {{ readyCount }} dari {{ rows.length }} rombel siap terbit
        </span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Wali Kelas</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Jumlah Siswa</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelengkapan Nilai</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Rapor</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="loading">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Memuat data rapor dan leger...
              </td>
            </tr>
            <tr
              v-else
              v-for="row in filteredRows"
              :key="row.id"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ row.kelas }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ row.waliKelas }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.jumlahSiswa }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ row.kelengkapan }}%</td>
              <td class="px-4 py-3">
                <span
                  :class="row.status === 'Siap Terbit' ? 'bg-success-soft text-on-success-soft' : 'bg-warning-soft text-on-warning-soft'"
                  class="px-2 py-0.5 rounded-full font-label text-label-sm"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="openDetailLeger(row)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Lihat / Cetak Leger
                </button>
              </td>
            </tr>
            <tr v-if="!loading && filteredRows.length === 0">
              <td colspan="6" class="px-4 py-8 text-center text-text-secondary">
                Tidak ada rombel pada status yang dipilih.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <div
      v-if="notifyModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Kirim Notifikasi Mode Rapor</h2>
          <button
            type="button"
            @click="notifyModalOpen = false"
            aria-label="Tutup modal"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div class="flex flex-col gap-3 text-body-sm">
          <div class="p-3 rounded-lg bg-surface-subtle border border-border">
            <p class="font-label text-label-sm text-text-secondary">Mode yang akan diaktifkan untuk Wali Kelas</p>
            <p class="font-headline text-title-md text-text-primary mt-0.5">
              {{ reportType === 'promotion' ? 'Rapor Kenaikan Kelas / Kelulusan' : 'Rapor Semesteran' }}
            </p>
            <p class="text-body-xs text-text-secondary mt-1">
              Target: {{ rows.length }} rombel (pilihan mode tetap tersimpan di browser).
            </p>
          </div>

          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Pesan Tambahan (opsional)</label>
            <textarea
              v-model.trim="notifyMessage"
              rows="3"
              placeholder="Contoh: Mohon lengkapi dan validasi rapor sesuai mode aktif."
              class="w-full rounded-md border-border text-body-sm"
            />
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            @click="notifyModalOpen = false"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            :disabled="sendingNotify"
            @click="sendModeNotificationToHomeroom"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
          >
            {{ sendingNotify ? 'Mengirim...' : 'Kirim & Aktifkan' }}
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="settingsModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Pengaturan Pengesahan Rapor</h2>
          <button
            type="button"
            @click="settingsModalOpen = false"
            aria-label="Tutup modal"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form @submit.prevent="saveSettings" class="flex flex-col gap-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Tempat Pengesahan</label>
              <input
                v-model.trim="settingsForm.endorsementPlace"
                type="text"
                required
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Pengesahan</label>
              <input
                v-model.trim="settingsForm.endorsementDate"
                type="text"
                required
                placeholder="20 Desember 2026"
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Jabatan</label>
              <input
                v-model.trim="settingsForm.principalTitle"
                type="text"
                required
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Kepala Sekolah</label>
              <input
                v-model.trim="settingsForm.principalName"
                type="text"
                required
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">NIP Kepala Sekolah</label>
            <input
              v-model.trim="settingsForm.principalNip"
              type="text"
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tanda Tangan (Base64 Data URL, opsional)</label>
            <input
              v-model.trim="settingsForm.principalSignature"
              type="text"
              placeholder="data:image/png;base64,..."
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-border">
            <button
              type="button"
              @click="settingsModalOpen = false"
              class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="savingSettings"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
            >
              {{ savingSettings ? 'Menyimpan...' : 'Simpan Pengaturan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div
      v-if="detailRow"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-4xl w-full p-gutter-lg flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Leger Kelas {{ detailRow.kelas }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              Wali Kelas: {{ detailRow.waliKelas }} • Status: {{ detailRow.status }} • Mode: {{ reportType === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran' }}
            </p>
          </div>
          <button
            type="button"
            @click="detailRow = null"
            aria-label="Tutup pratinjau"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div class="overflow-x-auto border border-border rounded-lg">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-3 py-2 font-label text-label-sm">NISN</th>
                <th class="px-3 py-2 font-label text-label-sm">Nama Siswa</th>
                <th class="px-3 py-2 font-label text-label-sm">Rata-rata</th>
                <th class="px-3 py-2 font-label text-label-sm">Status</th>
                <th v-if="reportType === 'promotion'" class="px-3 py-2 font-label text-label-sm">Keputusan</th>
                <th class="px-3 py-2 font-label text-label-sm text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="card in detailRow.cards" :key="card.id">
                <td class="px-3 py-2 font-mono text-xs">{{ card.student?.nisn || '-' }}</td>
                <td class="px-3 py-2">{{ card.student?.name || '-' }}</td>
                <td class="px-3 py-2 tabular-nums">{{ card.averageScore ?? '-' }}</td>
                <td class="px-3 py-2">{{ card.status || '-' }}</td>
                <td v-if="reportType === 'promotion'" class="px-3 py-2 text-text-secondary">
                  {{ formatDecisionLabel(card) }}
                </td>
                <td class="px-3 py-2 text-right whitespace-nowrap">
                  <button
                    type="button"
                    @click="openStudentReport(card)"
                    class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                  >
                    {{ reportType === 'promotion' ? 'Cetak Rapor Kenaikan' : 'Cetak Rapor Semester' }}
                  </button>
                </td>
              </tr>
              <tr v-if="detailRow.cards.length === 0">
                <td :colspan="reportType === 'promotion' ? 6 : 5" class="px-3 py-6 text-center text-text-secondary">
                  Belum ada data rapor tervalidasi untuk kelas ini.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button
            type="button"
            @click="detailRow = null"
            class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            @click="triggerBrowserPrint"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            Cetak Halaman
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="selectedReport"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:static print:p-0 print:bg-transparent"
    >
      <div class="rapor-print-area bg-white text-black border border-neutral-300 rounded-xl shadow-xl max-w-4xl w-full p-6 sm:p-7 flex flex-col gap-3.5 max-h-[92vh] overflow-y-auto print:shadow-none print:border-0 print:max-h-none print:overflow-visible print:p-0 print:gap-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2.5 print:hidden">
          <div class="flex items-center gap-2.5">
            <h2 class="font-headline text-title-lg text-neutral-900">
              {{ reportType === 'promotion' ? 'Rapor Kenaikan Kelas / Kelulusan' : 'Rapor Semesteran' }}
            </h2>
            <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 text-xs font-medium">
              {{ reportType === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran' }}
            </span>
          </div>
          <button
            type="button"
            @click="selectedReport = null"
            aria-label="Tutup rapor siswa"
            class="p-1 rounded-md text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div v-if="loadingReportDetail" class="py-10 text-center text-neutral-600 print:hidden">
          Memuat detail rapor siswa...
        </div>

        <div v-else class="flex flex-col gap-3.5 text-[12px] leading-snug text-neutral-900 print:gap-2 print:text-[10.5px] print:leading-tight">
          <h3 class="text-center font-bold text-[15px] tracking-tight print:text-[13px]">
            {{ reportType === 'promotion' ? 'Laporan Hasil Belajar (Rapor) & Keputusan Kenaikan Kelas' : 'Format Laporan Hasil Belajar (Rapor) Jenjang SMA' }}
          </h3>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[12px] print:grid-cols-2 print:gap-x-6 print:gap-y-0.5 print:text-[10.5px]">
            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Nama Peserta Didik</span>
              <span>:</span>
              <span class="font-medium">{{ selectedReport.student?.name || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Kelas</span>
              <span>:</span>
              <span>{{ selectedReport.class?.name || '-' }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>NISN</span>
              <span>:</span>
              <span class="font-mono">{{ selectedReport.student?.nisn || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Fase</span>
              <span>:</span>
              <span>{{ resolvePhase(selectedReport.class?.grade) }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Sekolah</span>
              <span>:</span>
              <span>{{ selectedReport.school?.name || 'SMA TESTING NEW' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Semester</span>
              <span>:</span>
              <span class="capitalize">{{ selectedReport.semester || '-' }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Alamat</span>
              <span>:</span>
              <span>{{ selectedReport.student?.address || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Tahun Pelajaran</span>
              <span>:</span>
              <span>{{ selectedReport.academicYear?.year || '-' }}</span>
            </div>
          </div>

          <table class="w-full border-collapse border border-neutral-800 text-[12px] print:text-[10px]">
            <thead>
              <tr class="bg-neutral-300 text-neutral-900">
                <th class="border border-neutral-800 px-2 py-1.5 w-11 text-center font-semibold print:py-1">No</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold print:py-1 print:px-2">Mata Pelajaran</th>
                <th class="border border-neutral-800 px-2 py-1.5 w-20 text-center font-semibold print:py-1">Nilai Akhir</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold print:py-1 print:px-2">Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(sub, idx) in selectedReport.subjects || []" :key="sub.subjectId || idx">
                <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums print:py-1">{{ idx + 1 }}</td>
                <td class="border border-neutral-800 px-3 py-1.5 print:py-1 print:px-2">{{ sub.subjectName || sub.subjectCode || '-' }}</td>
                <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums print:py-1">{{ sub.finalScore ?? '-' }}</td>
                <td class="border border-neutral-800 px-3 py-1.5 print:py-1 print:px-2">{{ sub.description || '-' }}</td>
              </tr>
              <tr v-if="!selectedReport.subjects || selectedReport.subjects.length === 0">
                <td colspan="4" class="border border-neutral-800 px-3 py-3 text-center text-neutral-600">
                  Belum ada rincian nilai mapel.
                </td>
              </tr>
            </tbody>
          </table>

          <table class="w-full border-collapse border border-neutral-800 text-[12px] print:text-[10px]">
            <thead>
              <tr class="bg-neutral-300 text-neutral-900">
                <th class="border border-neutral-800 px-2 py-1.5 w-11 text-center font-semibold print:py-1">No</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left w-1/3 font-semibold print:py-1 print:px-2">Ekstrakurikuler</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold print:py-1 print:px-2">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(ext, idx) in extracurricularRows" :key="idx">
                <td class="border border-neutral-800 px-2 py-1 text-center print:py-0.5">{{ ext.no }}</td>
                <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">{{ ext.name }}</td>
                <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">{{ ext.note }}</td>
              </tr>
            </tbody>
          </table>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-start print:grid-cols-2 print:gap-4">
            <table class="w-full max-w-sm border-collapse border border-neutral-800 text-[12px] print:text-[10px]">
              <thead>
                <tr class="bg-neutral-300 text-neutral-900">
                  <th colspan="2" class="border border-neutral-800 px-3 py-1 text-center font-semibold print:py-0.5">
                    Ketidakhadiran
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Sakit</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ selectedReport.attendanceSummary?.sakit ?? 0 }} hari
                  </td>
                </tr>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Izin</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ selectedReport.attendanceSummary?.izin ?? 0 }} hari
                  </td>
                </tr>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Tanpa Keterangan</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ selectedReport.attendanceSummary?.alpa ?? 0 }} hari
                  </td>
                </tr>
              </tbody>
            </table>

            <div class="flex flex-col gap-1.5 text-[12px] md:pl-4 print:text-[10px] print:pl-2 print:gap-1">
              <div>
                <span class="font-semibold">Tempat, Tanggal rapor:</span>
                <span>
                  {{ selectedReport.administration?.endorsementPlace || '-' }},
                  {{ selectedReport.administration?.endorsementDate || '-' }}
                </span>
              </div>
              <div class="border border-neutral-300 rounded p-2 bg-neutral-50 print:p-1.5">
                <span class="font-semibold block mb-0.5">Catatan Wali Kelas:</span>
                <span>{{ selectedReport.homeroomNotes || '-' }}</span>
              </div>
              <div
                v-if="reportType === 'promotion'"
                class="border border-neutral-800 rounded p-2 bg-neutral-100 print:p-1.5"
              >
                <span class="font-semibold block mb-0.5">Keputusan:</span>
                <span>{{ promotionDecisionText }}</span>
              </div>
            </div>
          </div>

          <div class="pt-2 text-[12px] flex flex-col gap-4 print:pt-1 print:text-[10px] print:gap-2">
            <div class="grid grid-cols-2 gap-6 text-center">
              <div class="flex flex-col items-center">
                <p class="mb-10 print:mb-7">TTD Orang Tua Peserta Didik</p>
                <p class="font-medium underline">
                  {{ selectedReport.student?.parents?.fatherName || selectedReport.student?.parents?.motherName || '..........................' }}
                </p>
              </div>
              <div class="flex flex-col items-center">
                <p class="mb-10 print:mb-7">TTD Wali Kelas</p>
                <p class="font-medium underline">{{ selectedReport.homeroomTeacher?.name || '-' }}</p>
                <p class="text-[11px] text-neutral-600 font-mono print:text-[9px]">
                  NIP. {{ selectedReport.homeroomTeacher?.nip || '-' }}
                </p>
              </div>
            </div>

            <div class="flex flex-col items-center text-center">
              <p class="mb-1 print:mb-0.5">TTD Kepala Sekolah</p>
              <img
                v-if="selectedReport.administration?.principalSignature"
                :src="selectedReport.administration.principalSignature"
                alt="Tanda tangan Kepala Sekolah"
                class="h-10 object-contain mb-0.5 print:h-8"
              >
              <div v-else class="h-8 print:h-6" />
              <p class="font-medium underline">{{ selectedReport.administration?.principalName || '-' }}</p>
              <p class="text-[11px] text-neutral-600 font-mono print:text-[9px]">
                NIP. {{ selectedReport.administration?.principalNip || '-' }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-3 border-t border-neutral-200 print:hidden">
          <button
            type="button"
            @click="selectedReport = null"
            class="px-4 py-2 rounded-md border border-neutral-300 font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            @click="triggerBrowserPrint"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
          >
            <Printer class="w-4 h-4" aria-hidden="true" />
            <span>Cetak Rapor</span>
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="toast.visible"
      role="status"
      class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-secondary text-on-secondary shadow-lg flex items-center gap-2 font-label text-label-md print:hidden"
    >
      <CheckCircle2 class="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Printer, Settings, Send, X, CheckCircle2 } from 'lucide-vue-next'
import { http } from '../../services/http'
import {
  getReportCards,
  getReportCardById,
  getReportCardSettings,
  updateReportCardSettings,
  getReportCardMode,
  sendReportCardModeNotification,
  readCachedReportMode,
  writeCachedReportMode,
  normalizeReportMode,
} from '../../services/api/eRapor'

const props = defineProps({
  reportMode: {
    type: String,
    default: '',
  },
})

const route = useRoute()
const router = useRouter()

const NOTIFY_STORAGE_KEY = 'tu_rapor_last_notify_v1'

const resolveInitialReportMode = () => {
  const fromQuery = normalizeReportMode(route.query?.mode)
  const fromCache = readCachedReportMode()
  const fromProps = normalizeReportMode(props.reportMode || route.meta?.reportMode)
  return fromQuery || fromCache || fromProps || 'semester'
}

const reportType = ref(resolveInitialReportMode())

const applyReportModeToUrl = (nextMode) => {
  const nextQuery = { ...route.query }
  if (nextMode === 'promotion') {
    nextQuery.mode = 'promotion'
  } else {
    delete nextQuery.mode
  }
  router.replace({ query: nextQuery }).catch(() => {})
}

const setReportMode = (mode) => {
  const nextMode = mode === 'promotion' ? 'promotion' : 'semester'
  reportType.value = nextMode
  writeCachedReportMode(nextMode)
  applyReportModeToUrl(nextMode)
}

const syncActiveModeFromServer = async () => {
  try {
    const res = await getReportCardMode().catch(() => null)
    const data = res?.data || res
    const serverMode = normalizeReportMode(data?.reportMode || data?.activeReportMode)
    if (serverMode) {
      reportType.value = serverMode
      writeCachedReportMode(serverMode)
      applyReportModeToUrl(serverMode)
    }
    if (data?.notifiedAt) {
      const label = serverMode === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran'
      const d = new Date(data.notifiedAt)
      const timeText = Number.isNaN(d.getTime())
        ? String(data.notifiedAt)
        : d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      lastNotifiedInfo.value = `Notifikasi mode ${label} terakhir: ${timeText}`
    }
  } catch {
    // fallback silently to cached mode
  }
}

watch(
  () => route.query?.mode,
  (val) => {
    const normalized = normalizeReportMode(val)
    if (normalized) reportType.value = normalized
  }
)

const statusFilter = ref('all')
const rows = ref([])
const loading = ref(false)
const errorMessage = ref('')
const detailRow = ref(null)

const selectedReport = ref(null)
const loadingReportDetail = ref(false)

const notifyModalOpen = ref(false)
const sendingNotify = ref(false)
const notifyMessage = ref('')
const lastNotifiedInfo = ref('')

const settingsModalOpen = ref(false)
const savingSettings = ref(false)
const settingsForm = ref({
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
  principalSignature: '',
})

const extracurricularRows = [
  { no: '1', name: 'Pramuka', note: '-' },
  { no: '2', name: 'Jurnalistik', note: '-' },
  { no: 'dst.', name: '', note: '' },
]

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2500)
}

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const resolvePhase = (grade) => {
  const g = String(grade || '').trim()
  if (g === '10' || g.toUpperCase() === 'X') return 'E'
  if (g === '11' || g === '12' || ['XI', 'XII'].includes(g.toUpperCase())) return 'F'
  return '-'
}

const getRawDecision = (card) => {
  return (
    card?.promotionDecision ||
    card?.promotion?.decision ||
    card?.promotionStatus ||
    card?.decision ||
    ''
  )
}

const formatDecisionLabel = (card) => {
  const raw = String(getRawDecision(card) || '').trim().toLowerCase()
  if (!raw) return '-'
  if (raw === 'promoted' || raw === 'naik' || raw === 'naik_kelas') {
    const target = card?.promotionTargetClass || card?.promotion?.targetClassName || ''
    return target ? `Naik ke ${target}` : 'Naik Kelas'
  }
  if (raw === 'retained' || raw === 'tinggal' || raw === 'tinggal_kelas') return 'Tinggal Kelas'
  if (raw === 'graduated' || raw === 'lulus') return 'Lulus'
  if (raw === 'not_graduated' || raw === 'tidak_lulus') return 'Tidak Lulus'
  return getRawDecision(card)
}

const promotionDecisionText = computed(() => {
  const card = selectedReport.value
  const label = formatDecisionLabel(card)
  if (label === '-') {
    return 'Belum ditetapkan oleh wali kelas.'
  }
  return `Berdasarkan pencapaian seluruh kompetensi, peserta didik ditetapkan: ${label.toUpperCase()}.`
})

const openNotifyModal = () => {
  notifyMessage.value = ''
  notifyModalOpen.value = true
}

const sendModeNotificationToHomeroom = async () => {
  sendingNotify.value = true
  try {
    const label = reportType.value === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran'
    const defaultMsg =
      reportType.value === 'promotion'
        ? 'Mode kenaikan kelas aktif, mohon lengkapi keputusan sebelum validasi.'
        : 'Mode rapor semesteran aktif, mohon lengkapi nilai dan catatan wali kelas.'
    const payload = {
      reportMode: reportType.value,
      lockHomeroomSubmission: true,
      classIds: rows.value.map((r) => r.id).filter(Boolean),
      message: notifyMessage.value || defaultMsg,
    }

    let syncedToServer = false
    try {
      await sendReportCardModeNotification(payload)
      syncedToServer = true
    } catch {
      syncedToServer = false
    }

    const info = syncedToServer
      ? `Mode ${label} aktif & terkirim ke ${rows.value.length} rombel.`
      : `Mode ${label} disimpan lokal untuk ${rows.value.length} rombel (menunggu endpoint BE).`

    writeCachedReportMode(reportType.value)
    try {
      localStorage.setItem(NOTIFY_STORAGE_KEY, info)
    } catch {
    }
    lastNotifiedInfo.value = info
    notifyModalOpen.value = false
    showToast(
      syncedToServer
        ? `Mode ${label} berhasil diaktifkan & notifikasi dikirim ke wali kelas.`
        : `Mode ${label} disimpan lokal & notifikasi disiapkan.`
    )
  } finally {
    sendingNotify.value = false
  }
}

const loadRaporData = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [classesRes, teachersRes, cardsRes] = await Promise.all([
      http('/classes?limit=100'),
      http('/teachers?limit=100').catch(() => null),
      getReportCards({ limit: 100 }).catch(() => null),
    ])

    const classes = extractList(classesRes)
    const teachers = extractList(teachersRes)
    const cards = extractList(cardsRes)

    const teacherNameById = new Map()
    teachers.forEach((t) => {
      const id = String(t.id || t._id || '')
      if (id) teacherNameById.set(id, t.name || t.nip || '-')
    })

    const cardsByClassId = new Map()
    cards.forEach((card) => {
      const cid = String(card.class?.id || card.classId || '')
      if (!cid) return
      if (!cardsByClassId.has(cid)) cardsByClassId.set(cid, [])
      cardsByClassId.get(cid).push(card)
    })

    rows.value = classes.map((cls) => {
      const id = String(cls.id || cls._id || '')
      const classCards = cardsByClassId.get(id) || []
      const studentCount = Number(cls.studentCount ?? cls.totalStudents ?? classCards.length ?? 0)
      const readyCards = classCards.filter((c) =>
        ['validated', 'forwarded_to_tu', 'published'].includes(c.status)
      ).length
      const kelengkapan =
        studentCount > 0 ? Math.min(100, Math.round((readyCards / studentCount) * 100)) : 0
      const homeroomId = String(cls.homeroomTeacherId || '')
      const waliKelas =
        classCards[0]?.homeroomTeacher?.name ||
        teacherNameById.get(homeroomId) ||
        '-'

      return {
        id,
        kelas: cls.name || '-',
        waliKelas,
        jumlahSiswa: studentCount,
        kelengkapan,
        status: kelengkapan >= 100 && studentCount > 0 ? 'Siap Terbit' : 'Menunggu Nilai',
        cards: classCards,
      }
    })
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data rapor dan leger.'
  } finally {
    loading.value = false
  }
}

const openSettingsModal = async () => {
  try {
    const res = await getReportCardSettings()
    const data = res?.data || res || {}
    settingsForm.value = {
      endorsementPlace: data.endorsementPlace || '',
      endorsementDate: data.endorsementDate || '',
      principalTitle: data.principalTitle || 'Kepala Sekolah',
      principalName: data.principalName || '',
      principalNip: data.principalNip || '',
      principalSignature: data.principalSignature || '',
    }
  } catch {
  }
  settingsModalOpen.value = true
}

const saveSettings = async () => {
  savingSettings.value = true
  try {
    const payload = {
      endorsementPlace: settingsForm.value.endorsementPlace,
      endorsementDate: settingsForm.value.endorsementDate,
      principalTitle: settingsForm.value.principalTitle,
      principalName: settingsForm.value.principalName,
      principalNip: settingsForm.value.principalNip || null,
      principalSignature: settingsForm.value.principalSignature || null,
    }
    await updateReportCardSettings(payload)
    settingsModalOpen.value = false
    showToast('Pengaturan pengesahan rapor tersimpan.')
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan pengaturan pengesahan.')
  } finally {
    savingSettings.value = false
  }
}

const openStudentReport = async (card) => {
  selectedReport.value = card
  loadingReportDetail.value = true
  try {
    const res = await getReportCardById(card.id)
    selectedReport.value = res?.data || res || card
  } catch (err) {
    showToast(err?.message || 'Gagal memuat detail rapor siswa.')
  } finally {
    loadingReportDetail.value = false
  }
}

const filteredRows = computed(() => {
  if (statusFilter.value === 'all') return rows.value
  return rows.value.filter((r) => r.status === statusFilter.value)
})

const readyCount = computed(() => rows.value.filter((r) => r.status === 'Siap Terbit').length)

const openDetailLeger = (row) => {
  detailRow.value = row
}

const triggerBrowserPrint = () => {
  window.print()
}

const printBatchLeger = () => {
  detailRow.value = filteredRows.value[0] || null
  showToast('Pratinjau leger rombel siap dicetak.')
}

onMounted(() => {
  try {
    lastNotifiedInfo.value = localStorage.getItem(NOTIFY_STORAGE_KEY) || ''
  } catch {
  }
  syncActiveModeFromServer()
  loadRaporData()
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<style>
@media print {
  @page {
    size: A4 portrait;
    margin: 9mm;
  }

  body * {
    visibility: hidden;
  }

  .rapor-print-area,
  .rapor-print-area * {
    visibility: visible;
  }

  .rapor-print-area {
    position: fixed !important;
    inset: 0 !important;
    width: 100% !important;
    max-width: none !important;
    max-height: none !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
    background: #fff !important;
    box-shadow: none !important;
    border: 0 !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
}
</style>