<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full min-w-0 overflow-x-hidden">
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden min-w-0">
      <div class="min-w-0 flex-1">
        <h1 class="font-headline text-headline-md text-text-primary break-words">
          Rapor Digital &amp; Leger Nilai
        </h1>
        <p class="font-body text-body-md text-text-secondary">
          Monitoring rapor per rombel, pengaturan pengesahan, aktivasi mode ke wali kelas, cetak leger, serta SKL &amp; Ijazah alumni.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0 max-w-full">
        <button
          type="button"
          @click="openSettingsModal"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer transition-colors"
        >
          <Settings class="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Pengaturan Pengesahan</span>
        </button>
        <button
          v-if="reportType !== 'alumni'"
          type="button"
          :disabled="sendingNotify || rows.length === 0"
          @click="openNotifyModal"
          class="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle text-text-primary font-label text-label-sm cursor-pointer transition-colors disabled:opacity-50"
        >
          <Send class="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{{ sendingNotify ? 'Mengirim...' : 'Kirim Notif Mode ke Wali Kelas' }}</span>
        </button>
        <button
          v-if="reportType !== 'alumni'"
          type="button"
          :disabled="loading || filteredRows.length === 0"
          @click="printBatchLeger"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary/90 text-on-primary font-label text-label-md shadow-sm cursor-pointer transition-colors disabled:opacity-50"
        >
          <Printer class="w-4 h-4 shrink-0" aria-hidden="true" />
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

    <!-- Mode Selector -->
    <section class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-wrap items-center justify-between gap-3 print:hidden min-w-0">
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
        <button
          type="button"
          @click="setReportMode('alumni')"
          :aria-pressed="reportType === 'alumni'"
          :class="reportType === 'alumni' ? 'bg-secondary text-on-secondary' : 'bg-surface-subtle text-on-surface-subtle hover:bg-border/60'"
          class="px-3.5 py-1.5 rounded-md font-label text-label-sm cursor-pointer transition-colors"
        >
          SKL &amp; Ijazah (Alumni)
        </button>
      </div>

      <div v-if="reportType !== 'alumni'" class="flex flex-wrap items-center gap-2">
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

      <div v-else class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        <input
          v-model.trim="alumniGraduationYear"
          type="text"
          placeholder="Tahun lulus (mis. 2027)"
          class="w-full sm:w-40 rounded-md border-border text-body-sm py-1.5 px-3"
          @keyup.enter="loadAlumniData"
        >
        <input
          v-model.trim="alumniSearch"
          type="text"
          placeholder="Cari nama / NISN / no. SKL..."
          class="w-full sm:w-56 rounded-md border-border text-body-sm py-1.5 px-3"
          @keyup.enter="loadAlumniData"
        >
        <button
          type="button"
          @click="loadAlumniData"
          class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
        >
          Cari
        </button>
      </div>
    </section>

    <!-- Tabel Rapor & Leger Rombel -->
    <article v-if="reportType !== 'alumni'" class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden print:hidden">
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

    <!-- Tabel SKL & Ijazah (Rekap Per Kelas) -->
    <article v-else class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden print:hidden">
      <div class="px-4 py-2.5 border-b border-border bg-surface-subtle/40 flex flex-wrap items-center justify-between gap-2">
        <span class="font-label text-label-sm text-text-secondary">
          Rekap Per Kelas
        </span>
        <span class="font-label text-label-sm text-text-secondary tabular-nums">
          {{ alumniClassGroups.length }} kelas • {{ alumniRows.length }} alumni
        </span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-surface-subtle border-b border-border">
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas Asal</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tahun Lulus</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Jumlah Alumni</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelengkapan No. SKL / Ijazah</th>
              <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border font-body text-body-sm">
            <tr v-if="loadingAlumni">
              <td colspan="5" class="px-4 py-8 text-center text-text-secondary">
                Memuat data alumni per kelas...
              </td>
            </tr>
            <tr
              v-else
              v-for="group in alumniClassGroups"
              :key="group.key"
              class="hover:bg-surface-subtle/40 transition-colors"
            >
              <td class="px-4 py-3 font-medium text-text-primary">{{ group.className }}</td>
              <td class="px-4 py-3 text-text-secondary">{{ group.graduationYear }}</td>
              <td class="px-4 py-3 tabular-nums text-text-primary">{{ group.items.length }} siswa</td>
              <td class="px-4 py-3 tabular-nums text-text-secondary">
                SKL {{ group.sklReady }}/{{ group.items.length }} • Ijazah {{ group.ijazahReady }}/{{ group.items.length }}
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  @click="openAlumniClassModal(group)"
                  class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  Lihat / Cetak Kelas
                </button>
              </td>
            </tr>
            <tr v-if="!loadingAlumni && alumniClassGroups.length === 0">
              <td colspan="5" class="px-4 py-8 text-center text-text-secondary">
                Belum ada data alumni yang cocok dengan filter.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>

    <!-- Modal Daftar Alumni Per Kelas -->
    <div
      v-if="alumniClassModal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-5xl w-full p-gutter-lg flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">
              Dokumen Kelulusan Kelas {{ alumniClassModal.className }}
            </h2>
            <p class="font-body text-body-sm text-text-secondary">
              Tahun Lulus: {{ alumniClassModal.graduationYear }} • {{ alumniClassModal.items.length }} siswa
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              :disabled="printingBatch"
              @click="printClassCertificates(alumniClassModal, 'skl')"
              class="px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm cursor-pointer disabled:opacity-50"
            >
              Cetak SKL 1 Kelas
            </button>
            <button
              type="button"
              :disabled="printingBatch"
              @click="printClassCertificates(alumniClassModal, 'ijazah')"
              class="px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
            >
              Cetak Ijazah 1 Kelas
            </button>
            <button
              type="button"
              @click="alumniClassModal = null"
              aria-label="Tutup daftar alumni kelas"
              class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
            >
              <X class="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="overflow-x-auto border border-border rounded-lg">
          <table class="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-3 py-2 font-label text-label-sm">NISN</th>
                <th class="px-3 py-2 font-label text-label-sm">Nama Alumni</th>
                <th class="px-3 py-2 font-label text-label-sm">No. SKL</th>
                <th class="px-3 py-2 font-label text-label-sm">No. Ijazah</th>
                <th class="px-3 py-2 font-label text-label-sm text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="item in alumniClassModal.items" :key="item.studentId">
                <td class="px-3 py-2 font-mono text-xs">{{ item.nisn || '-' }}</td>
                <td class="px-3 py-2 font-medium">{{ item.name || '-' }}</td>
                <td class="px-3 py-2 font-mono text-xs text-text-secondary">{{ item.graduation?.sklNumber || '-' }}</td>
                <td class="px-3 py-2 font-mono text-xs text-text-secondary">{{ item.graduation?.certificateNumber || '-' }}</td>
                <td class="px-3 py-2 text-right whitespace-nowrap">
                  <div class="inline-flex items-center justify-end gap-3">
                    <button
                      type="button"
                      @click="openAlumniMetaModal(item)"
                      class="font-label text-label-sm text-text-secondary hover:text-text-primary hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      @click="openCertificatePrint(item.studentId, 'skl')"
                      class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Cetak SKL
                    </button>
                    <button
                      type="button"
                      @click="openCertificatePrint(item.studentId, 'ijazah')"
                      class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Cetak Ijazah
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Modal Edit Nomor SKL & Ijazah -->
    <div
      v-if="alumniMetaModal.open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-4">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Nomor SKL &amp; Ijazah</h2>
            <p class="font-body text-body-xs text-text-secondary">{{ alumniMetaModal.studentName }}</p>
          </div>
          <button
            type="button"
            @click="alumniMetaModal.open = false"
            aria-label="Tutup modal nomor dokumen"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form @submit.prevent="saveAlumniMeta" class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nomor SKL</label>
            <input
              v-model.trim="alumniMetaModal.sklNumber"
              type="text"
              placeholder="421.3/045/SKL/2027"
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Nomor Ijazah</label>
            <input
              v-model.trim="alumniMetaModal.certificateNumber"
              type="text"
              placeholder="DN-01/D-SMA/2027/00123"
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Kelulusan (YYYY-MM-DD)</label>
            <input
              v-model.trim="alumniMetaModal.graduationDate"
              type="date"
              class="w-full rounded-md border-border font-mono text-body-sm"
            >
          </div>
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Catatan</label>
            <textarea
              v-model.trim="alumniMetaModal.notes"
              rows="2"
              class="w-full rounded-md border-border text-body-sm"
            />
          </div>
          <div class="flex justify-end gap-2 pt-2 border-t border-border">
            <button
              type="button"
              @click="alumniMetaModal.open = false"
              class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="savingAlumniMeta"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
            >
              {{ savingAlumniMeta ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Pratinjau & Cetak SKL / Ijazah (Teleport ke body) -->
    <Teleport to="body">
      <div
        v-if="certificatePrintList.length > 0"
        class="print-portal-root fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      >
        <div class="rapor-print-area bg-white text-black border border-neutral-300 rounded-xl shadow-xl max-w-4xl w-full p-6 sm:p-7 flex flex-col gap-5 max-h-[92vh] overflow-y-auto print:shadow-none print:border-0 print:max-h-none print:overflow-visible print:p-0 print:gap-0">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 print:hidden">
            <div class="flex flex-col min-w-0">
              <span class="font-label text-label-md text-neutral-800">
                Pratinjau {{ certificatePrintList[0]?.type === 'ijazah' ? 'Ijazah' : 'Surat Keterangan Lulus (SKL)' }} ({{ certificatePrintList.length }} dokumen)
              </span>
              <span class="font-mono text-[11px] text-neutral-500 break-all">
                Nama file: {{ activeCertificateFileName }}.pdf
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                @click="triggerBrowserPrint(activeCertificateFileName)"
                class="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
              >
                <Printer class="w-4 h-4" aria-hidden="true" />
                <span>Cetak / Unduh PDF</span>
              </button>
              <button
                type="button"
                @click="certificatePrintList = []"
                aria-label="Tutup pratinjau dokumen"
                class="p-1 rounded-md text-neutral-600 hover:bg-neutral-100 cursor-pointer"
              >
                <X class="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <template v-for="(doc, idx) in certificatePrintList" :key="doc.student?.studentId || idx">
            <!-- TEMPLATE SKL (+ Watermark Tut Wuri Handayani) -->
            <section
              v-if="doc.type !== 'ijazah'"
              class="doc-page doc-skl relative overflow-hidden flex flex-col justify-between gap-2 text-[10.5px] leading-tight text-black bg-white"
            >
              <img
                v-if="resolveTutWuriLogo(doc)"
                :src="resolveTutWuriLogo(doc)"
                alt=""
                aria-hidden="true"
                class="doc-watermark pointer-events-none select-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] object-contain opacity-[0.07] mix-blend-multiply z-0"
              >

              <div class="relative z-10 flex flex-col gap-1.5">
                <SchoolLetterhead :school="doc.school" variant="formal" />

                <div class="text-center">
                  <h2 class="font-bold text-[13.5px] underline tracking-wide">SURAT KETERANGAN LULUS</h2>
                  <p class="text-[10.5px]">Nomor: <span class="font-mono">{{ doc.graduation?.sklNumber || '400.3.11.1/......' }}</span></p>
                </div>

                <p class="text-[10.5px]">
                  Yang bertanda tangan di bawah ini, Kepala <strong>{{ resolveSchoolName(doc) }}</strong> menerangkan bahwa :
                </p>

                <div class="grid grid-cols-[195px_10px_1fr] gap-y-[1px] pl-2 text-[10.5px]">
                  <span>Satuan Pendidikan</span><span>:</span><span class="font-medium">{{ resolveSchoolName(doc) }}</span>
                  <span>Nomor Pokok Satuan Pendidikan</span><span>:</span><span class="font-mono">{{ doc.school?.npsn || '-' }}</span>
                  <span>Nama Lengkap</span><span>:</span><span class="font-bold uppercase">{{ doc.student?.name || '-' }}</span>
                  <span>Tempat, Tanggal Lahir</span><span>:</span><span>{{ doc.student?.birthPlace || '-' }}, {{ doc.student?.tanggal_lahir || '-' }}</span>
                  <span>Nomor Induk Siswa Nasional</span><span>:</span><span class="font-mono">{{ doc.student?.nisn || '-' }}</span>
                  <span>Nomor Ijazah</span><span>:</span><span class="font-mono">{{ doc.graduation?.certificateNumber || '-' }}</span>
                  <span>Tanggal Kelulusan</span><span>:</span><span>{{ doc.graduation?.graduationDate || '-' }}</span>
                  <span>Kurikulum</span><span>:</span><span>{{ doc.graduation?.curriculum || 'Kurikulum Merdeka' }}</span>
                  <span>Program Keahlian</span><span>:</span><span>{{ doc.graduation?.major || doc.graduation?.className || '-' }}</span>
                  <span>Konsentrasi Keahlian</span><span>:</span><span>{{ doc.graduation?.concentration || doc.graduation?.className || '-' }}</span>
                </div>

                <p class="text-[10.5px]">
                  Dinyatakan <strong>LULUS</strong> dari Satuan Pendidikan berdasarkan kriteria kelulusan <strong>{{ resolveSchoolName(doc) }}</strong> Tahun Ajaran <strong>{{ doc.graduation?.academicYear || '-' }}</strong>, dengan nilai sebagai berikut :
                </p>

                <table class="w-full border-collapse border border-black text-[9.5px]">
                  <thead>
                    <tr class="bg-neutral-100">
                      <th class="border border-black px-2 py-0.5 w-11 text-center font-semibold">No</th>
                      <th class="border border-black px-2.5 py-0.5 text-left font-semibold">Mata Pelajaran</th>
                      <th class="border border-black px-2 py-0.5 w-24 text-center font-semibold">Nilai</th>
                    </tr>
                  </thead>
                  <tbody>
                    <template v-for="group in buildSklSubjectGroups(doc)" :key="group.label">
                      <tr class="bg-neutral-50">
                        <td colspan="3" class="border border-black px-2 py-[1.5px] font-bold text-[9px]">
                          {{ group.label }}
                        </td>
                      </tr>
                      <tr v-for="row in group.items" :key="`${group.label}-${row.no}-${row.name}`">
                        <td class="border border-black px-2 py-[1.5px] text-center tabular-nums">{{ row.no }}.</td>
                        <td class="border border-black px-2.5 py-[1.5px]">{{ row.name }}</td>
                        <td class="border border-black px-2 py-[1.5px] text-center tabular-nums">{{ row.score }}</td>
                      </tr>
                    </template>
                    <tr class="font-bold bg-neutral-50">
                      <td colspan="2" class="border border-black px-2.5 py-0.5 text-center">Rata-Rata</td>
                      <td class="border border-black px-2 py-0.5 text-center tabular-nums">
                        {{ doc.graduation?.averageFinalScore ?? '-' }}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <p class="text-[10px] leading-tight">
                  Surat Keterangan Lulus ini berlaku sementara sampai dengan diterbitkannya Ijazah Tahun Ajaran {{ doc.graduation?.academicYear || '-' }}, untuk menjadikan maklum bagi yang berkepentingan.
                </p>
              </div>

              <div class="relative z-10 pt-2 grid grid-cols-[1fr_112px_1fr] items-end gap-3 text-[10.5px] shrink-0">
                <div aria-hidden="true" />

                <div class="flex justify-center">
                  <div class="w-[90px] h-[120px] border border-black flex items-center justify-center text-center text-[9.5px] overflow-hidden bg-white shrink-0">
                    <img
                      v-if="resolveStudentPhoto(doc) && !failedPhotoKeys.has(resolveDocPhotoKey(doc, idx))"
                      :src="resolveStudentPhoto(doc)"
                      :alt="`Foto 3x4 ${doc.student?.name || 'Siswa'}`"
                      class="w-full h-full object-cover object-top block"
                      @error="() => markPhotoFailed(resolveDocPhotoKey(doc, idx))"
                    >
                    <span v-else class="px-1.5 font-medium">Foto 3x4</span>
                  </div>
                </div>

                <div class="text-left pl-4 flex flex-col">
                  <p>
                    {{ doc.administration?.endorsementPlace || settingsForm.endorsementPlace || 'Tempat' }}, {{ doc.administration?.endorsementDate || doc.graduation?.graduationDate || 'DD MM YYYY' }}
                  </p>
                  <p>{{ doc.administration?.principalTitle || 'Kepala' }} {{ resolveSchoolName(doc) }}</p>
                  <img
                    v-if="doc.administration?.principalSignature || settingsForm.principalSignature"
                    :src="normalizeMediaUrl(doc.administration?.principalSignature || settingsForm.principalSignature)"
                    alt="Tanda tangan Kepala Sekolah"
                    class="h-10 object-contain my-1 self-start mix-blend-multiply"
                  >
                  <div v-else class="h-11" />
                  <p class="font-bold underline">{{ doc.administration?.principalName || settingsForm.principalName || 'Nama Kepsek' }}</p>
                  <p class="text-[9.5px] font-mono">NIP. {{ doc.administration?.principalNip || settingsForm.principalNip || '-' }}</p>
                </div>
              </div>
            </section>

            <!-- TEMPLATE IJAZAH (A4 210x297mm — Pasfoto 3x4 + TTD Kepsek selalu di bawah) -->
            <section
              v-else
              class="doc-page doc-ijazah relative overflow-hidden flex flex-col justify-between text-[11px] leading-relaxed text-black px-8 py-7 bg-white border border-black/15 print:border-0 print:px-6 print:py-5"
            >
              <img
                v-if="resolveTutWuriLogo(doc)"
                :src="resolveTutWuriLogo(doc)"
                alt=""
                aria-hidden="true"
                class="doc-watermark ijazah-watermark pointer-events-none select-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] object-contain opacity-[0.07] mix-blend-multiply z-0"
              >

              <div class="relative z-10 flex flex-col gap-3">
                <div class="flex justify-end items-center gap-2 text-[10.5px]">
                  <span>No. Ijazah:</span>
                  <span class="font-mono border-b border-black min-w-[165px] text-center pb-[1px]">
                    {{ doc.graduation?.certificateNumber || '' }}
                  </span>
                </div>

                <div class="grid grid-cols-[1fr_96px_1fr] items-start gap-2">
                  <div class="flex items-center gap-2 pt-0.5 min-w-0">
                    <img
                      v-if="resolveTutWuriLogo(doc)"
                      :src="resolveTutWuriLogo(doc)"
                      alt="Logo Tut Wuri Handayani"
                      class="w-10 h-10 object-contain shrink-0 block mix-blend-multiply"
                    >
                    <p class="text-[7px] font-semibold uppercase leading-[1.2] text-left max-w-[145px]">
                      {{ resolveNomenklaturKementerian(doc) }}
                    </p>
                  </div>

                  <div class="flex justify-center">
                    <img
                      v-if="resolveGarudaLogo(doc)"
                      :src="resolveGarudaLogo(doc)"
                      alt="Garuda Pancasila"
                      class="w-[62px] h-[62px] object-contain block mix-blend-multiply"
                    >
                    <div
                      v-else
                      class="w-[62px] h-[62px] border border-dashed border-black/40 flex items-center justify-center text-[7px] text-center text-black/60 leading-tight"
                    >
                      LOGO<br>GARUDA
                    </div>
                  </div>

                  <div aria-hidden="true" />
                </div>

                <div class="text-center flex flex-col items-center gap-0.5">
                  <p class="text-[9.5px] font-semibold uppercase tracking-wide leading-tight max-w-[440px]">
                    {{ resolveNomenklaturKementerian(doc) }}
                  </p>
                  <h2 class="font-bold text-[19px] tracking-[0.22em] mt-2">IJAZAH</h2>
                  <p class="text-[9px] italic border-b border-black/70 px-6 pb-0.5">
                    {{ doc.graduation?.educationLevelLabel || 'PENDIDIKAN MENENGAH' }}
                  </p>
                  <p class="text-[10.5px] font-semibold uppercase mt-1 tracking-wide">
                    TAHUN AJARAN
                    <span class="inline-block border-b border-black min-w-[100px] text-center font-mono">
                      {{ doc.graduation?.academicYear || '.... / ....' }}
                    </span>
                  </p>
                </div>

                <div class="flex flex-col gap-3 mt-2">
                  <div class="grid grid-cols-[165px_12px_1fr] gap-y-1 pl-10 text-[11px] max-w-[540px]">
                    <span class="font-medium">Program Keahlian</span><span>:</span>
                    <span class="border-b border-black/80 pb-[1px]">{{ doc.graduation?.major || '' }}</span>
                    <span class="font-medium">Kompetensi Keahlian</span><span>:</span>
                    <span class="border-b border-black/80 pb-[1px]">{{ doc.graduation?.className || '' }}</span>
                  </div>

                  <div class="text-center flex flex-col items-center gap-1">
                    <p class="text-[10.5px]">Dengan ini menyatakan bahwa</p>
                    <p class="font-bold text-[14px] uppercase tracking-wide border-b border-black px-8 pb-0.5 min-w-[300px]">
                      {{ doc.student?.name || '' }}
                    </p>
                  </div>

                  <div class="grid grid-cols-[195px_12px_1fr] gap-y-1 pl-14 text-[11px] max-w-[580px]">
                    <span>tempat, tanggal lahir</span><span>:</span>
                    <span class="border-b border-black/80 pb-[1px]">
                      {{ doc.student?.birthPlace || '-' }}, {{ doc.student?.tanggal_lahir || '-' }}
                    </span>
                    <span>Nomor Induk Siswa Nasional</span><span>:</span>
                    <span class="font-mono border-b border-black/80 pb-[1px]">{{ doc.student?.nisn || '' }}</span>
                  </div>

                  <div class="text-center my-1">
                    <p class="font-bold text-[17px] tracking-[0.38em]">L U L U S</p>
                    <p class="text-[10.5px]">dari,</p>
                  </div>

                  <div class="grid grid-cols-[195px_12px_1fr] gap-y-1 pl-14 text-[11px] max-w-[580px]">
                    <span>satuan pendidikan</span><span>:</span>
                    <span class="border-b border-black/80 pb-[1px]">{{ resolveSchoolName(doc) }}</span>
                    <span>Nomor Pokok Sekolah Nasional</span><span>:</span>
                    <span class="font-mono border-b border-black/80 pb-[1px]">{{ doc.school?.npsn || '' }}</span>
                  </div>

                  <p class="text-[10.5px] pl-10 leading-[1.8] max-w-[640px]">
                    berdasarkan Keputusan Kepala
                    <span class="inline-block border-b border-black/80 min-w-[160px] text-center font-medium px-2">
                      {{ resolveSchoolName(doc) }}
                    </span>
                    Nomor
                    <span class="inline-block border-b border-black/80 min-w-[155px] text-center font-mono px-2">
                      {{ doc.graduation?.sklNumber || '' }}
                    </span>
                    tanggal
                    <span class="inline-block border-b border-black/80 min-w-[100px] text-center px-2">
                      {{ doc.graduation?.graduationDate || '' }}
                    </span>
                    setelah memenuhi seluruh kriteria sesuai dengan peraturan perundang-undangan.
                  </p>
                </div>
              </div>

              <div class="relative z-10 grid grid-cols-2 items-end text-[11px] pt-6 mt-4 shrink-0">
                <div class="flex justify-center">
                  <div class="w-[92px] h-[122px] border border-dashed border-black flex items-center justify-center text-center text-[9px] leading-snug overflow-hidden bg-white shrink-0">
                    <img
                      v-if="resolveStudentPhoto(doc) && !failedPhotoKeys.has(resolveDocPhotoKey(doc, idx))"
                      :src="resolveStudentPhoto(doc)"
                      :alt="`Pasfoto ${doc.student?.name || 'Siswa'}`"
                      class="w-full h-full object-cover object-top block"
                      @error="() => markPhotoFailed(resolveDocPhotoKey(doc, idx))"
                    >
                    <span v-else class="px-2">
                      pasfoto<br>3x4 cm<br>hitam putih<br>atau<br>berwarna
                    </span>
                  </div>
                </div>

                <div class="text-left pl-6 flex flex-col">
                  <p class="border-b border-black/80 pb-0.5 w-56">
                    {{ doc.administration?.endorsementPlace || settingsForm.endorsementPlace || '' }}{{ (doc.administration?.endorsementDate || doc.graduation?.graduationDate) ? `, ${doc.administration?.endorsementDate || doc.graduation?.graduationDate}` : '' }}
                  </p>
                  <p class="mt-0.5">{{ doc.administration?.principalTitle || 'Kepala' }},</p>
                  <img
                    v-if="doc.administration?.principalSignature || settingsForm.principalSignature"
                    :src="normalizeMediaUrl(doc.administration?.principalSignature || settingsForm.principalSignature)"
                    alt="Tanda tangan Kepala Sekolah"
                    class="h-11 object-contain my-1 self-start mix-blend-multiply"
                  >
                  <div v-else class="h-12" />
                  <p class="font-semibold border-b border-black pb-[1px] w-56">
                    {{ doc.administration?.principalName || settingsForm.principalName || '' }}
                  </p>
                  <p class="text-[10px] font-mono mt-0.5">
                    NIP. {{ doc.administration?.principalNip || settingsForm.principalNip || '' }}
                  </p>
                </div>
              </div>
            </section>
          </template>

          <div class="flex justify-end gap-2 pt-3 border-t border-neutral-200 print:hidden">
            <button
              type="button"
              @click="certificatePrintList = []"
              class="px-4 py-2 rounded-md border border-neutral-300 font-label text-label-md cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              @click="triggerBrowserPrint(activeCertificateFileName)"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              <Printer class="w-4 h-4" aria-hidden="true" />
              <span>Cetak / Unduh PDF</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Modal Notifikasi Mode -->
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
              Menyimpan mode ke server (PUT /report-cards/settings) dan mengirim notifikasi ke {{ rows.length }} wali kelas rombel (POST /report-cards/notify-homeroom).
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

    <!-- Modal Pengaturan Pengesahan & Identitas Nasional -->
    <div
      v-if="settingsModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-2xl w-full p-gutter-lg flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <h2 class="font-headline text-title-lg text-text-primary">Pengaturan Pengesahan &amp; Identitas Cetak</h2>
          <button
            type="button"
            @click="settingsModalOpen = false"
            aria-label="Tutup modal"
            class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form @submit.prevent="saveSettings" class="flex flex-col gap-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Tempat Pengesahan</label>
              <input v-model.trim="settingsForm.endorsementPlace" type="text" required class="w-full rounded-md border-border text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Pengesahan</label>
              <input v-model.trim="settingsForm.endorsementDate" type="text" required placeholder="20 Desember 2026" class="w-full rounded-md border-border text-body-sm">
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Jabatan</label>
              <input v-model.trim="settingsForm.principalTitle" type="text" required class="w-full rounded-md border-border text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Nama Kepala Sekolah</label>
              <input v-model.trim="settingsForm.principalName" type="text" required class="w-full rounded-md border-border text-body-sm">
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">NIP Kepala Sekolah</label>
              <input v-model.trim="settingsForm.principalNip" type="text" class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Tanda Tangan (Base64 Data URL, opsional)</label>
              <input v-model.trim="settingsForm.principalSignature" type="text" placeholder="data:image/png;base64,..." class="w-full rounded-md border-border font-mono text-body-sm">
            </div>
          </div>

          <div class="border-t border-border pt-3 flex flex-col gap-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-label text-label-md text-text-primary">Logo Garuda, Tut Wuri Handayani &amp; Nomenklatur</h3>
                <p class="font-body text-body-xs text-text-secondary">
                  Upload PNG transparan (maks 2 MB) atau reset ke default backend.
                </p>
              </div>
              <button
                type="button"
                :disabled="Boolean(savingAsset)"
                @click="resetNationalAssets"
                class="px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-xs cursor-pointer disabled:opacity-50"
              >
                Reset ke Default
              </button>
            </div>

            <div>
              <label class="block font-label text-label-sm text-text-secondary mb-1">Nomenklatur Kementerian</label>
              <input
                v-model.trim="nomenklaturForm"
                type="text"
                placeholder="KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH REPUBLIK INDONESIA"
                class="w-full rounded-md border-border text-body-sm"
              >
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3 rounded-lg border border-border bg-surface-subtle/40 flex flex-col gap-2">
                <span class="font-label text-label-sm text-text-primary">Logo Garuda Pancasila</span>
                <div class="h-16 flex items-center justify-center bg-white border border-border rounded p-1">
                  <img
                    v-if="schoolProfileCache.logoGaruda"
                    :src="normalizeMediaUrl(schoolProfileCache.logoGaruda)"
                    alt="Preview Logo Garuda"
                    class="max-h-full object-contain mix-blend-multiply"
                  >
                  <span v-else class="text-xs text-text-secondary">Default Backend</span>
                </div>
                <label class="inline-flex items-center justify-center px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-xs cursor-pointer">
                  <span>{{ savingAsset === 'garuda' ? 'Mengunggah...' : 'Upload Logo Garuda' }}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    class="sr-only"
                    :disabled="Boolean(savingAsset)"
                    @change="(e) => onAssetFileChange(e, 'garuda')"
                  >
                </label>
              </div>

              <div class="p-3 rounded-lg border border-border bg-surface-subtle/40 flex flex-col gap-2">
                <span class="font-label text-label-sm text-text-primary">Logo Tut Wuri Handayani</span>
                <div class="h-16 flex items-center justify-center bg-white border border-border rounded p-1">
                  <img
                    v-if="schoolProfileCache.logoTutWuriHandayani"
                    :src="normalizeMediaUrl(schoolProfileCache.logoTutWuriHandayani)"
                    alt="Preview Logo Tut Wuri Handayani"
                    class="max-h-full object-contain mix-blend-multiply"
                  >
                  <span v-else class="text-xs text-text-secondary">Default Backend</span>
                </div>
                <label class="inline-flex items-center justify-center px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-xs cursor-pointer">
                  <span>{{ savingAsset === 'tut-wuri' ? 'Mengunggah...' : 'Upload Logo Tut Wuri' }}</span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    class="sr-only"
                    :disabled="Boolean(savingAsset)"
                    @change="(e) => onAssetFileChange(e, 'tut-wuri')"
                  >
                </label>
              </div>
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2 border-t border-border">
            <button type="button" @click="settingsModalOpen = false" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">
              Batal
            </button>
            <button type="submit" :disabled="savingSettings" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50">
              {{ savingSettings ? 'Menyimpan...' : 'Simpan Pengaturan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Detail Leger Kelas -->
    <div
      v-if="detailRow"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:hidden"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-4xl w-full p-gutter-lg flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Leger Kelas {{ detailRow.kelas }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              Wali Kelas: {{ detailRow.waliKelas }} • Status: {{ detailRow.status }} • Mode: {{ reportType === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran' }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              :disabled="printingClassReports || detailRow.cards.length === 0"
              @click="printClassReports(detailRow)"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer disabled:opacity-50"
            >
              <Printer class="w-4 h-4" aria-hidden="true" />
              <span>{{ printingClassReports ? 'Menyiapkan...' : 'Cetak 1 Kelas' }}</span>
            </button>
            <button
              type="button"
              @click="detailRow = null"
              aria-label="Tutup pratinjau"
              class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer"
            >
              <X class="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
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
                  <button type="button" @click="openStudentReport(card, detailRow.kelas)" class="font-label text-label-sm text-primary hover:underline cursor-pointer">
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
          <button type="button" @click="detailRow = null" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">
            Tutup
          </button>
          <button type="button" @click="triggerBrowserPrint(buildLegerFileName(detailRow))" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
            Cetak Halaman
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Rapor Siswa / 1 Kelas (Teleport ke body + Watermark Tut Wuri Handayani) -->
    <Teleport to="body">
      <div
        v-if="reportPrintList.length > 0"
        class="print-portal-root fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
      >
        <div class="rapor-print-area bg-white text-black border border-neutral-300 rounded-xl shadow-xl max-w-4xl w-full p-6 sm:p-7 flex flex-col gap-5 max-h-[92vh] overflow-y-auto print:shadow-none print:border-0 print:max-h-none print:overflow-visible print:p-0 print:gap-0">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2.5 print:hidden">
            <div class="flex flex-col min-w-0">
              <div class="flex flex-wrap items-center gap-2.5">
                <h2 class="font-headline text-title-lg text-neutral-900">
                  {{ reportType === 'promotion' ? 'Rapor Kenaikan Kelas / Kelulusan' : 'Rapor Semesteran' }}
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 text-xs font-medium">
                  {{ reportPrintList.length }} siswa
                </span>
              </div>
              <span class="font-mono text-[11px] text-neutral-500 break-all">
                Nama file: {{ activeReportFileName }}.pdf
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="triggerBrowserPrint(activeReportFileName)"
                class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
              >
                <Printer class="w-4 h-4" aria-hidden="true" />
                <span>Cetak / Unduh PDF</span>
              </button>
              <button
                type="button"
                @click="reportPrintList = []"
                aria-label="Tutup rapor siswa"
                class="p-1 rounded-md text-neutral-600 hover:bg-neutral-100 cursor-pointer"
              >
                <X class="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div v-if="loadingReportDetail" class="py-10 text-center text-neutral-600 print:hidden">
            Memuat detail rapor siswa...
          </div>

          <template v-else>
            <section
              v-for="(rep, rIdx) in reportPrintList"
              :key="rep.id || rIdx"
              class="doc-page relative overflow-hidden flex flex-col justify-between gap-4 text-[11.5px] leading-snug text-black bg-white px-7 py-6 border border-black/15 print:border-0 print:px-5 print:py-4 print:gap-2.5 print:text-[10px] print:leading-tight"
            >
              <!-- Watermark Tut Wuri Handayani menyatu tanpa kotak -->
              <img
                v-if="resolveTutWuriLogo(rep)"
                :src="resolveTutWuriLogo(rep)"
                alt=""
                aria-hidden="true"
                class="doc-watermark pointer-events-none select-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] object-contain opacity-[0.06] mix-blend-multiply z-0"
              >

              <div class="relative z-10 flex flex-col gap-3 print:gap-2">
                <SchoolLetterhead :school="rep.school" variant="formal" />

                <h3 class="text-center font-bold text-[14.5px] tracking-tight print:text-[12.5px]">
                  {{ reportType === 'promotion' ? 'Laporan Hasil Belajar (Rapor) & Keputusan Kenaikan Kelas' : 'Format Laporan Hasil Belajar (Rapor) Jenjang SMA' }}
                </h3>

                <!-- Identitas Siswa 2 Kolom Sejajar -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[11px] print:grid-cols-2 print:gap-x-6 print:gap-y-0.5 print:text-[10px]">
                  <div class="grid grid-cols-[120px_10px_1fr]"><span>Nama Peserta Didik</span><span>:</span><span class="font-semibold">{{ rep.student?.name || '-' }}</span></div>
                  <div class="grid grid-cols-[115px_10px_1fr]"><span>Kelas</span><span>:</span><span>{{ rep.class?.name || '-' }}</span></div>
                  <div class="grid grid-cols-[120px_10px_1fr]"><span>NISN</span><span>:</span><span class="font-mono">{{ rep.student?.nisn || '-' }}</span></div>
                  <div class="grid grid-cols-[115px_10px_1fr]"><span>Fase</span><span>:</span><span>{{ resolvePhase(rep.class?.grade) }}</span></div>
                  <div class="grid grid-cols-[120px_10px_1fr]"><span>Sekolah</span><span>:</span><span>{{ resolveSchoolName(rep) }}</span></div>
                  <div class="grid grid-cols-[115px_10px_1fr]"><span>Semester</span><span>:</span><span class="capitalize">{{ rep.semester || '-' }}</span></div>
                  <div class="grid grid-cols-[120px_10px_1fr]"><span>Alamat</span><span>:</span><span>{{ rep.student?.address || '-' }}</span></div>
                  <div class="grid grid-cols-[115px_10px_1fr]"><span>Tahun Pelajaran</span><span>:</span><span>{{ rep.academicYear?.year || '-' }}</span></div>
                </div>

                <!-- Tabel Nilai -->
                <table class="w-full border-collapse border border-black text-[11px] print:text-[9.5px] bg-transparent">
                  <thead>
                    <tr class="bg-neutral-100 text-black">
                      <th class="border border-black px-2 py-1.5 w-11 text-center font-semibold">No</th>
                      <th class="border border-black px-3 py-1.5 text-left font-semibold">Mata Pelajaran</th>
                      <th class="border border-black px-2 py-1.5 w-20 text-center font-semibold">Nilai Akhir</th>
                      <th class="border border-black px-3 py-1.5 text-left font-semibold">Capaian Kompetensi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(sub, idx) in rep.subjects || []" :key="sub.subjectId || idx">
                      <td class="border border-black px-2 py-1.5 text-center tabular-nums">{{ idx + 1 }}</td>
                      <td class="border border-black px-3 py-1.5">{{ sub.subjectName || sub.subjectCode || '-' }}</td>
                      <td class="border border-black px-2 py-1.5 text-center tabular-nums">{{ sub.finalScore ?? '-' }}</td>
                      <td class="border border-black px-3 py-1.5">{{ sub.description || '-' }}</td>
                    </tr>
                    <tr v-if="!rep.subjects || rep.subjects.length === 0">
                      <td colspan="4" class="border border-black px-3 py-3 text-center">Belum ada rincian nilai mapel.</td>
                    </tr>
                  </tbody>
                </table>

                <!-- Ketidakhadiran + Catatan & Keputusan Sejajar -->
                <div class="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 items-start print:grid-cols-[240px_1fr] print:gap-4">
                  <table class="w-full border-collapse border border-black text-[11px] print:text-[9.5px] bg-white">
                    <thead>
                      <tr class="bg-neutral-100 text-black">
                        <th colspan="2" class="border border-black px-3 py-1 text-center font-semibold">Ketidakhadiran</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td class="border border-black px-3 py-1">Sakit</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ rep.attendanceSummary?.sakit ?? 0 }} hari</td></tr>
                      <tr><td class="border border-black px-3 py-1">Izin</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ rep.attendanceSummary?.izin ?? 0 }} hari</td></tr>
                      <tr><td class="border border-black px-3 py-1">Tanpa Keterangan</td><td class="border border-black px-3 py-1 text-center tabular-nums">{{ rep.attendanceSummary?.alpa ?? 0 }} hari</td></tr>
                    </tbody>
                  </table>

                  <div class="flex flex-col gap-1.5 text-[11px] print:text-[9.5px]">
                    <div class="text-right">
                      <span class="font-semibold">Tempat, Tanggal rapor:</span>
                      <span> {{ rep.administration?.endorsementPlace || settingsForm.endorsementPlace || '-' }}, {{ rep.administration?.endorsementDate || settingsForm.endorsementDate || '-' }}</span>
                    </div>
                    <div class="border border-black rounded px-3 py-1.5 bg-white">
                      <span class="font-semibold block mb-0.5">Catatan Wali Kelas:</span>
                      <span>{{ rep.homeroomNotes || '-' }}</span>
                    </div>
                    <div v-if="reportType === 'promotion'" class="border border-black rounded px-3 py-1.5 bg-neutral-50">
                      <span class="font-semibold block mb-0.5">Keputusan:</span>
                      <span>{{ formatDecisionLabel(rep) === '-' ? 'Belum ditetapkan oleh wali kelas.' : `Keputusan: ${formatDecisionLabel(rep).toUpperCase()}.` }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Blok Tanda Tangan Rapi & Proporsional -->
              <div class="relative z-10 pt-5 text-[11px] flex flex-col gap-5 print:pt-4 print:text-[9.5px] print:gap-4 shrink-0">
                <div class="grid grid-cols-2 gap-8 text-center">
                  <div class="flex flex-col items-center">
                    <p class="mb-12 print:mb-10">TTD Orang Tua Peserta Didik</p>
                    <p class="font-medium underline">
                      {{ rep.student?.parents?.fatherName || rep.student?.parents?.motherName || '..........................' }}
                    </p>
                  </div>
                  <div class="flex flex-col items-center">
                    <p class="mb-12 print:mb-10">TTD Wali Kelas</p>
                    <p class="font-medium underline">{{ rep.homeroomTeacher?.name || '-' }}</p>
                    <p class="text-[10px] font-mono print:text-[8.5px]">
                      NIP. {{ rep.homeroomTeacher?.nip || '-' }}
                    </p>
                  </div>
                </div>

                <div class="flex flex-col items-center text-center">
                  <p class="mb-1 print:mb-0.5">TTD Kepala Sekolah</p>
                  <img
                    v-if="rep.administration?.principalSignature || settingsForm.principalSignature"
                    :src="normalizeMediaUrl(rep.administration?.principalSignature || settingsForm.principalSignature)"
                    alt="Tanda tangan Kepala Sekolah"
                    class="h-10 object-contain mb-0.5 mix-blend-multiply print:h-8"
                  >
                  <div v-else class="h-10 print:h-8" />
                  <p class="font-medium underline">{{ rep.administration?.principalName || settingsForm.principalName || '-' }}</p>
                  <p class="text-[10px] font-mono print:text-[8.5px]">
                    NIP. {{ rep.administration?.principalNip || settingsForm.principalNip || '-' }}
                  </p>
                </div>
              </div>
            </section>
          </template>

          <div class="flex justify-end gap-2 pt-3 border-t border-neutral-200 print:hidden">
            <button type="button" @click="reportPrintList = []" class="px-4 py-2 rounded-md border border-neutral-300 font-label text-label-md cursor-pointer">Tutup</button>
            <button type="button" @click="triggerBrowserPrint(activeReportFileName)" class="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">
              <Printer class="w-4 h-4" aria-hidden="true" /><span>Cetak / Unduh PDF</span>
            </button>
          </div>
        </div>
      </div>
    </Teleport>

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
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, defineComponent, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Printer, Settings, Send, X, CheckCircle2 } from 'lucide-vue-next'
import { http } from '../../services/http'
import {
  getReportCards,
  getReportCardById,
  getReportCardSettings,
  updateReportCardSettings,
  notifyHomeroomReportMode,
} from '../../services/api/eRapor'

const route = useRoute()
const router = useRouter()

const MODE_STORAGE_KEY = 'tu_rapor_mode_v1'
const NOTIFY_STORAGE_KEY = 'tu_rapor_last_notify_v1'
const DEFAULT_NOMENKLATUR = 'KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH REPUBLIK INDONESIA'

const schoolProfileCache = ref({
  schoolName: '',
  logo_sekolah: '',
  logoPemda: '',
  logoGaruda: '',
  logoTutWuriHandayani: '',
  nomenklaturKementerian: '',
  kopBaris1: '',
  kopBaris2: '',
  alamatLengkap: '',
  teleponEmailKop: '',
})

const studentPhotoCache = ref(new Map())
const failedPhotoKeys = ref(new Set())

const resolveActiveSlug = () => String(route.params?.schoolSlug || '').trim()

const resolveApiBaseUrl = () =>
  (
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    'https://api-ternant-v2.vercel.app'
  ).replace(/\/+$/, '')

const extractTokenFromObj = (obj) => {
  if (!obj || typeof obj !== 'object') return ''
  return String(
    obj.accessToken ||
      obj.access_token ||
      obj.token ||
      obj.jwt ||
      obj.data?.accessToken ||
      obj.data?.access_token ||
      obj.data?.token ||
      ''
  ).trim()
}

const readAuthToken = (slug) => {
  const candidates = []
  if (slug) {
    candidates.push(`sims_auth_${slug}`, `session:${slug}`, `auth_${slug}`, `token_${slug}`)
  }
  candidates.push('sims_auth', 'auth_token', 'accessToken', 'access_token', 'token')

  for (const storage of [sessionStorage, localStorage]) {
    for (const key of candidates) {
      try {
        const raw = storage.getItem(key)
        if (!raw) continue
        if (raw.startsWith('eyJ') || raw.startsWith('Bearer ')) {
          return raw.replace(/^Bearer\s+/i, '').trim()
        }
        const parsed = JSON.parse(raw)
        const token = extractTokenFromObj(parsed)
        if (token) return token
      } catch {}
    }
  }
  return ''
}

const persistSchoolProfileCache = (slug, profile) => {
  try {
    const serialized = JSON.stringify(profile)
    if (slug) localStorage.setItem(`sims_school_profile_${slug}`, serialized)
    localStorage.setItem('sims_school_profile', serialized)
  } catch {}
}

const loadSchoolProfileCache = () => {
  try {
    const slug = resolveActiveSlug()
    const keys = slug
      ? [`sims_school_profile_${slug}`, `sims_school_settings_${slug}`]
      : ['sims_school_profile', 'sims_school_settings']

    const merged = {
      schoolName: '',
      logo_sekolah: '',
      logoPemda: '',
      logoGaruda: '',
      logoTutWuriHandayani: '',
      nomenklaturKementerian: '',
      kopBaris1: '',
      kopBaris2: '',
      alamatLengkap: '',
      teleponEmailKop: '',
    }

    for (const key of keys) {
      const raw = localStorage.getItem(key)
      if (!raw) continue
      const parsed = JSON.parse(raw)
      const src = parsed?.data || parsed?.school || parsed || {}
      merged.schoolName = merged.schoolName || src.schoolName || src.name || ''
      merged.logo_sekolah = merged.logo_sekolah || src.logo_sekolah || src.logoUrl || src.schoolLogo || ''
      merged.logoPemda = merged.logoPemda || src.logoPemda || src.logo_pemda || src.pemdaLogo || ''
      merged.logoGaruda = merged.logoGaruda || src.logoGaruda || src.logo_garuda || src.garudaLogo || ''
      merged.logoTutWuriHandayani = merged.logoTutWuriHandayani || src.logoTutWuriHandayani || src.logo_tut_wuri_handayani || src.tutWuriLogo || ''
      merged.nomenklaturKementerian = merged.nomenklaturKementerian || src.nomenklaturKementerian || src.nomenklatur_kementerian || ''
      merged.kopBaris1 = merged.kopBaris1 || src.kopBaris1 || src.kop_baris_1 || src.headerLine1 || ''
      merged.kopBaris2 = merged.kopBaris2 || src.kopBaris2 || src.kop_baris_2 || src.headerLine2 || ''
      merged.alamatLengkap = merged.alamatLengkap || src.alamatLengkap || src.address || ''
      merged.teleponEmailKop = merged.teleponEmailKop || src.teleponEmailKop || src.contactLine || ''
    }

    schoolProfileCache.value = merged
  } catch {}
}

const applySchoolProfilePayload = (src) => {
  if (!src || typeof src !== 'object') return
  const slug = resolveActiveSlug()
  const prev = schoolProfileCache.value
  const nextProfile = {
    schoolName: src.schoolName ?? src.name ?? prev.schoolName ?? '',
    logo_sekolah: src.logo_sekolah ?? src.logoUrl ?? src.schoolLogo ?? prev.logo_sekolah ?? '',
    logoPemda: src.logoPemda ?? src.logo_pemda ?? src.pemdaLogo ?? prev.logoPemda ?? '',
    logoGaruda: src.logoGaruda ?? src.logo_garuda ?? src.garudaLogo ?? prev.logoGaruda ?? '',
    logoTutWuriHandayani: src.logoTutWuriHandayani ?? src.logo_tut_wuri_handayani ?? src.tutWuriLogo ?? prev.logoTutWuriHandayani ?? '',
    nomenklaturKementerian: src.nomenklaturKementerian ?? src.nomenklatur_kementerian ?? prev.nomenklaturKementerian ?? '',
    kopBaris1: src.kopBaris1 ?? src.kop_baris_1 ?? src.headerLine1 ?? prev.kopBaris1 ?? '',
    kopBaris2: src.kopBaris2 ?? src.kop_baris_2 ?? src.headerLine2 ?? prev.kopBaris2 ?? '',
    alamatLengkap: src.alamatLengkap ?? src.address ?? prev.alamatLengkap ?? '',
    teleponEmailKop: src.teleponEmailKop ?? src.contactLine ?? prev.teleponEmailKop ?? '',
  }
  schoolProfileCache.value = nextProfile
  persistSchoolProfileCache(slug, nextProfile)
}

const fetchSchoolProfileFromApi = async () => {
  const slug = resolveActiveSlug()
  if (!slug) return

  const baseUrl = resolveApiBaseUrl()
  const token = readAuthToken(slug)
  const headers = token ? { Authorization: `Bearer ${token}` } : {}
  const url = `${baseUrl}/api/v1/${encodeURIComponent(slug)}/school-profile`

  try {
    let json = null
    const res = await fetch(url, { headers })
    if (res.ok) {
      json = await res.json().catch(() => null)
    } else {
      json = await http('/school-profile').catch(() => null)
    }
    const src = json?.data?.data || json?.data || json?.school || json
    applySchoolProfilePayload(src)
  } catch {}
}

const resolveSchoolName = (doc) =>
  doc?.school?.schoolName || doc?.school?.name || schoolProfileCache.value.schoolName || 'SEKOLAH'

const resolveNomenklaturKementerian = (doc) =>
  doc?.school?.nomenklaturKementerian ||
  doc?.school?.nomenklatur_kementerian ||
  schoolProfileCache.value.nomenklaturKementerian ||
  DEFAULT_NOMENKLATUR

const normalizeMediaUrl = (raw) => {
  const val = String(raw || '').trim()
  if (!val) return ''
  if (/^(https?:|data:|blob:)/i.test(val)) return val
  const baseUrl = resolveApiBaseUrl()
  return `${baseUrl}/${val.replace(/^\/+/, '')}`
}

const resolveTutWuriLogo = (doc) => {
  const s = doc?.school || {}
  const cache = schoolProfileCache.value
  return normalizeMediaUrl(
    s.logoTutWuriHandayani || s.logo_tut_wuri_handayani || s.tutWuriLogo || cache.logoTutWuriHandayani || ''
  )
}

const resolveGarudaLogo = (doc) => {
  const s = doc?.school || {}
  const cache = schoolProfileCache.value
  return normalizeMediaUrl(
    s.logoGaruda || s.logo_garuda || s.garudaLogo || cache.logoGaruda || ''
  )
}

const resolveDocPhotoKey = (doc, idx = 0) =>
  String(doc?.student?.studentId || doc?.student?.nisn || doc?.graduation?.certificateNumber || idx)

const markPhotoFailed = (key) => {
  const next = new Set(failedPhotoKeys.value)
  next.add(String(key))
  failedPhotoKeys.value = next
}

const resolveStudentPhoto = (doc) => {
  const st = doc?.student || {}
  const grad = doc?.graduation || {}
  const studentId = String(st.studentId || st.id || grad.studentId || '').trim()

  const candidates = [
    st.pasFoto,
    st.pas_foto,
    st.photoUrl,
    st.photo_url,
    st.foto,
    st.photo,
    st.avatar,
    grad.pasFoto,
    grad.student?.pasFoto,
    doc?.pasFoto,
    studentId ? studentPhotoCache.value.get(studentId) : '',
  ]
  const found = candidates.find((v) => typeof v === 'string' && v.trim())
  return normalizeMediaUrl(found || '')
}

const hydrateStudentPhotos = async (studentIds = []) => {
  const uniqueIds = [...new Set(studentIds.map((id) => String(id || '').trim()).filter(Boolean))]
  const missing = uniqueIds.filter((id) => !studentPhotoCache.value.has(id))
  if (missing.length === 0) return

  const nextMap = new Map(studentPhotoCache.value)
  await Promise.allSettled(
    missing.map(async (studentId) => {
      const res = await http(`/students/${studentId}`).catch(() => null)
      const data = res?.data || res || {}
      const photo = data.pasFoto || data.pas_foto || data.photoUrl || data.foto || ''
      if (photo) nextMap.set(studentId, photo)
    })
  )
  studentPhotoCache.value = nextMap
}

const normalizeCertificateDoc = (rawDoc) => {
  const doc = rawDoc?.data || rawDoc || {}
  const schoolFromApi = doc.school || {}
  if (schoolFromApi.logoGaruda || schoolFromApi.logoTutWuriHandayani || schoolFromApi.nomenklaturKementerian) {
    applySchoolProfilePayload(schoolFromApi)
  }
  return {
    ...doc,
    school: {
      ...schoolProfileCache.value,
      ...schoolFromApi,
    },
  }
}

const buildSklSubjectGroups = (doc) => {
  const apiSubjects = Array.isArray(doc?.subjects)
    ? doc.subjects
    : Array.isArray(doc?.graduation?.subjects)
      ? doc.graduation.subjects
      : []

  if (apiSubjects.length > 0) {
    const groups = [
      { label: 'Mata Pelajaran Umum', items: [] },
      { label: 'Mata Pelajaran Kejuruan', items: [] },
      { label: 'Mata Pelajaran Pilihan', items: [] },
      { label: 'Muatan Lokal', items: [] },
    ]
    apiSubjects.forEach((s, i) => {
      const cat = String(s.category || s.group || '').toLowerCase()
      const entry = {
        no: i + 1,
        name: s.subjectName || s.name || s.subjectCode || '-',
        score: s.finalScore ?? s.score ?? '-',
      }
      if (cat.includes('kejuruan') || cat.includes('vocational')) groups[1].items.push(entry)
      else if (cat.includes('pilihan') || cat.includes('elective')) groups[2].items.push(entry)
      else if (cat.includes('mulok') || cat.includes('local')) groups[3].items.push(entry)
      else groups[0].items.push(entry)
    })
    return groups.filter((g) => g.items.length > 0)
  }

  return [
    {
      label: 'Mata Pelajaran Umum',
      items: [
        { no: 1, name: 'Pendidikan Agama Islam dan Budi Pekerti', score: '' },
        { no: 2, name: 'Pendidikan Pancasila', score: '' },
        { no: 3, name: 'Bahasa Indonesia', score: '' },
        { no: 4, name: 'Pendidikan Jasmani, Olahraga dan Kesehatan', score: '' },
        { no: 5, name: 'Sejarah', score: '' },
        { no: 6, name: 'Seni Budaya', score: '' },
      ],
    },
    {
      label: 'Mata Pelajaran Kejuruan',
      items: [
        { no: 7, name: 'Matematika', score: '' },
        { no: 8, name: 'Bahasa Inggris', score: '' },
        { no: 9, name: 'Informatika', score: '' },
        { no: 10, name: 'Projek Ilmu Pengetahuan Alam dan Sosial', score: '' },
        { no: 11, name: 'Dasar-dasar Program Keahlian', score: '' },
        { no: 12, name: 'Konsentrasi Keahlian', score: '' },
        { no: 13, name: 'Proyek Kreativitas, Inovasi dan Kewirausahaan', score: '' },
        { no: 14, name: 'Praktik Kerja Lapangan', score: '' },
      ],
    },
    {
      label: 'Mata Pelajaran Pilihan',
      items: [{ no: 15, name: 'Mata Pelajaran Pilihan', score: '' }],
    },
    {
      label: 'Muatan Lokal',
      items: [{ no: 16, name: 'Bahasa Jawa', score: '' }],
    },
  ]
}

const SchoolLetterhead = defineComponent({
  name: 'SchoolLetterhead',
  props: {
    school: { type: Object, default: null },
    variant: { type: String, default: 'formal' },
  },
  setup(props) {
    return () => {
      const s = props.school || {}
      const cache = schoolProfileCache.value
      const logoPemda = normalizeMediaUrl(s.logoPemda || s.logo_pemda || cache.logoPemda || '')
      const logoSekolah = normalizeMediaUrl(s.logo_sekolah || s.logoUrl || cache.logo_sekolah || '')
      const kopBaris1 = s.kopBaris1 || cache.kopBaris1 || 'PEMERINTAH / YAYASAN'
      const kopBaris2 = s.kopBaris2 || cache.kopBaris2 || 'DINAS PENDIDIKAN DAN KEBUDAYAAN'
      const schoolName = s.schoolName || s.name || cache.schoolName || 'SEKOLAH'
      const alamatLengkap = s.alamatLengkap || s.address || cache.alamatLengkap || ''
      const teleponEmailKop = s.teleponEmailKop || s.contactLine || cache.teleponEmailKop || ''

      const renderLogoSlot = (src, alt, fallbackLabel, isSecondary = false) => {
        if (src) {
          return h('div', { class: 'w-[76px] h-[76px] shrink-0 flex items-center justify-center overflow-hidden mx-auto' }, [
            h('img', { src, alt, class: 'max-w-full max-h-full w-auto h-auto object-contain block mix-blend-multiply' }),
          ])
        }
        if (isSecondary) {
          return h('div', { class: 'w-[76px] h-[76px] shrink-0', 'aria-hidden': 'true' })
        }
        return h(
          'div',
          { class: 'w-[76px] h-[76px] shrink-0 border border-black flex items-center justify-center text-[9px] font-bold tracking-wider text-center leading-tight mx-auto' },
          [fallbackLabel]
        )
      }

      return h(
        'header',
        {
          class:
            'kop-surat kop-formal grid grid-cols-[76px_minmax(0,1fr)_76px] items-center gap-3 text-black pb-3 mb-2 w-full border-b-[3px] border-black shadow-[inset_0_-6px_0_0_#fff,inset_0_-7.5px_0_0_#000]',
        },
        [
          renderLogoSlot(logoPemda, 'Logo Pemerintah Daerah', 'PEMDA', false),
          h('div', { class: 'flex flex-col items-center justify-center text-center min-w-0 w-full px-2' }, [
            h('p', { class: 'text-[11.5px] font-semibold uppercase tracking-[0.08em] leading-[1.3]' }, kopBaris1),
            h('p', { class: 'text-[12.5px] font-bold uppercase tracking-[0.06em] leading-[1.3]' }, kopBaris2),
            h('p', { class: 'text-[17.5px] font-extrabold uppercase tracking-[0.04em] leading-[1.2] mt-0.5' }, schoolName),
            alamatLengkap ? h('p', { class: 'text-[10px] font-normal leading-[1.3] mt-1' }, alamatLengkap) : null,
            teleponEmailKop ? h('p', { class: 'text-[9.5px] font-normal leading-[1.25] mt-0.5' }, teleponEmailKop) : null,
          ]),
          renderLogoSlot(logoSekolah, 'Logo Sekolah', 'SEKOLAH', !logoPemda),
        ]
      )
    }
  },
})

const props = defineProps({
  reportMode: { type: String, default: '' },
})

const normalizeMode = (raw) => {
  const s = String(raw || '').toLowerCase()
  if (s === 'alumni' || s === 'skl' || s === 'ijazah') return 'alumni'
  if (s === 'promotion' || s === 'kenaikan') return 'promotion'
  return 'semester'
}

const resolveInitialReportMode = () => {
  if (route.query?.mode) return normalizeMode(route.query.mode)
  if (props.reportMode) return normalizeMode(props.reportMode)
  if (route.meta?.reportMode) return normalizeMode(route.meta.reportMode)
  try {
    const cached = localStorage.getItem(MODE_STORAGE_KEY)
    if (cached) return normalizeMode(cached)
  } catch {}
  return 'semester'
}

const reportType = ref(resolveInitialReportMode())

const applyReportModeToUrl = (nextMode) => {
  const nextQuery = { ...route.query }
  if (nextMode === 'semester') delete nextQuery.mode
  else nextQuery.mode = nextMode
  router.replace({ query: nextQuery }).catch(() => {})
}

const setReportMode = async (mode) => {
  const nextMode = normalizeMode(mode)
  reportType.value = nextMode
  applyReportModeToUrl(nextMode)
  try { localStorage.setItem(MODE_STORAGE_KEY, nextMode) } catch {}

  if (nextMode === 'alumni') {
    await loadAlumniData()
    return
  }

  try {
    await updateReportCardSettings({ raporMode: nextMode })
  } catch {}
}

const statusFilter = ref('all')
const rows = ref([])
const loading = ref(false)
const errorMessage = ref('')
const detailRow = ref(null)

const alumniRows = ref([])
const loadingAlumni = ref(false)
const alumniGraduationYear = ref('')
const alumniSearch = ref('')
const alumniClassModal = ref(null)
const printingBatch = ref(false)
const certificatePrintList = ref([])
const certificateBatchMeta = ref({ className: '', graduationYear: '' })
const savingAlumniMeta = ref(false)
const alumniMetaModal = ref({
  open: false,
  studentId: '',
  studentName: '',
  sklNumber: '',
  certificateNumber: '',
  graduationDate: '',
  notes: '',
})

const reportPrintList = ref([])
const reportBatchMeta = ref({ className: '', academicYear: '' })
const loadingReportDetail = ref(false)
const printingClassReports = ref(false)

const notifyModalOpen = ref(false)
const sendingNotify = ref(false)
const notifyMessage = ref('')
const lastNotifiedInfo = ref('')

const settingsModalOpen = ref(false)
const savingSettings = ref(false)
const savingAsset = ref('')
const nomenklaturForm = ref(DEFAULT_NOMENKLATUR)
const settingsForm = ref({
  endorsementPlace: '',
  endorsementDate: '',
  principalTitle: 'Kepala Sekolah',
  principalName: '',
  principalNip: '',
  principalSignature: '',
})

const toast = ref({ visible: false, message: '' })
let toastTimer = null
let restoreTitleTimer = null
const originalDocumentTitle = typeof document !== 'undefined' ? document.title : 'SIMS'

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value.visible = false }, 2800)
}

const slugFileSegment = (value, fallback = 'DOKUMEN') => {
  const cleaned = String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return cleaned || fallback
}

const buildDocumentFilename = ({ prefix, nisn, name, className, period, isBatch }) => {
  const p = slugFileSegment(prefix, 'DOKUMEN')
  const per = slugFileSegment(period, String(new Date().getFullYear()))
  if (isBatch) {
    const cls = slugFileSegment(className, 'SEMUA-KELAS')
    return `${p}_${cls}_${per}`
  }
  const id = slugFileSegment(nisn, 'TANPA-NISN')
  const nm = slugFileSegment(name, 'SISWA')
  return `${p}_${id}_${nm}_${per}`
}

const activeCertificateFileName = computed(() => {
  const list = certificatePrintList.value
  if (!list.length) return 'DOKUMEN'
  const type = list[0]?.type === 'ijazah' ? 'IJAZAH' : 'SKL'
  const isBatch = list.length > 1
  const first = list[0]
  return buildDocumentFilename({
    prefix: type,
    nisn: first?.student?.nisn || first?.student?.studentId,
    name: first?.student?.name,
    className: certificateBatchMeta.value.className || first?.graduation?.className,
    period: certificateBatchMeta.value.graduationYear || first?.graduation?.graduationYear || first?.graduation?.academicYear,
    isBatch,
  })
})

const activeReportFileName = computed(() => {
  const list = reportPrintList.value
  if (!list.length) return 'RAPOR'
  const prefix = reportType.value === 'promotion' ? 'RAPOR-KENAIKAN' : 'RAPOR-SEMESTER'
  const isBatch = list.length > 1
  const first = list[0]
  return buildDocumentFilename({
    prefix,
    nisn: first?.student?.nisn || first?.student?.studentId,
    name: first?.student?.name,
    className: reportBatchMeta.value.className || first?.class?.name,
    period: reportBatchMeta.value.academicYear || first?.academicYear?.year,
    isBatch,
  })
})

const buildLegerFileName = (row) => {
  if (!row) return 'LEGER-ROMBEL'
  return buildDocumentFilename({
    prefix: reportType.value === 'promotion' ? 'LEGER-KENAIKAN' : 'LEGER-SEMESTER',
    className: row.kelas,
    period: row.cards?.[0]?.academicYear?.year,
    isBatch: true,
  })
}

const restoreDocumentTitle = () => {
  if (typeof document === 'undefined') return
  document.body.classList.remove('printing-active')
  document.title = originalDocumentTitle
  if (restoreTitleTimer) {
    clearTimeout(restoreTitleTimer)
    restoreTitleTimer = null
  }
}

const triggerBrowserPrint = async (suggestedFilename = '') => {
  await nextTick()
  if (typeof document !== 'undefined') {
    document.body.classList.add('printing-active')
    if (suggestedFilename) document.title = suggestedFilename
    if (restoreTitleTimer) clearTimeout(restoreTitleTimer)
    window.addEventListener('afterprint', restoreDocumentTitle, { once: true })
    restoreTitleTimer = setTimeout(restoreDocumentTitle, 4000)
  }
  requestAnimationFrame(() => window.print())
}

const extractList = (res) => {
  if (Array.isArray(res)) return res
  if (Array.isArray(res?.data)) return res.data
  if (Array.isArray(res?.items)) return res.items
  return []
}

const alumniClassGroups = computed(() => {
  const map = new Map()
  for (const item of alumniRows.value) {
    const className = item.graduation?.className || 'Tanpa Kelas'
    const graduationYear = item.graduation?.graduationYear || '-'
    const key = `${className}__${graduationYear}`
    if (!map.has(key)) {
      map.set(key, { key, className, graduationYear, items: [], sklReady: 0, ijazahReady: 0 })
    }
    const g = map.get(key)
    g.items.push(item)
    if (item.graduation?.sklNumber) g.sklReady += 1
    if (item.graduation?.certificateNumber) g.ijazahReady += 1
  }
  return Array.from(map.values())
})

const resolvePhase = (grade) => {
  const g = String(grade || '').trim()
  if (g === '10' || g.toUpperCase() === 'X') return 'E'
  if (g === '11' || g === '12' || ['XI', 'XII'].includes(g.toUpperCase())) return 'F'
  return '-'
}

const formatDecisionLabel = (card) => {
  const raw = String(card?.promotionDecision || card?.promotion?.decision || '').trim().toLowerCase()
  if (!raw) return '-'
  const target = card?.promotedToGrade ? ` (${card.promotedToGrade})` : ''
  if (raw === 'promoted' || raw === 'naik' || raw === 'naik_kelas') return `Naik Kelas${target}`
  if (raw === 'retained' || raw === 'tinggal' || raw === 'tinggal_kelas') return 'Tinggal Kelas'
  if (raw === 'graduated' || raw === 'lulus') return 'Lulus'
  if (raw === 'not_graduated' || raw === 'tidak_lulus') return 'Tidak Lulus'
  return card.promotionDecision
}

const syncServerReportMode = async () => {
  if (route.query?.mode) return
  try {
    const res = await getReportCardSettings()
    const serverMode = res?.data?.raporMode
    if (serverMode === 'promotion' || serverMode === 'semester') reportType.value = serverMode
  } catch {}
}

const openNotifyModal = () => {
  notifyMessage.value = ''
  notifyModalOpen.value = true
}

const sendModeNotificationToHomeroom = async () => {
  sendingNotify.value = true
  try {
    const backendMode = reportType.value === 'promotion' ? 'promotion' : 'semester'
    const label = backendMode === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran'
    const classIds = rows.value.map((r) => r.id).filter(Boolean)

    await updateReportCardSettings({ raporMode: backendMode })

    const message = notifyMessage.value || `Mode rapor aktif saat ini: ${label}. Mohon lengkapi dan validasi E-Rapor.`
    const results = await Promise.allSettled(
      classIds.map((classId) => notifyHomeroomReportMode({ classId, message }))
    )

    const sentCount = results.filter((r) => r.status === 'fulfilled').length
    const failedCount = results.length - sentCount

    const info =
      failedCount === 0
        ? `Mode ${label} aktif & notif terkirim ke ${sentCount}/${classIds.length} wali kelas.`
        : `Mode ${label} aktif • Notif terkirim ${sentCount}/${classIds.length} rombel (${failedCount} dilewati/gagal).`

    lastNotifiedInfo.value = info
    try { localStorage.setItem(NOTIFY_STORAGE_KEY, info) } catch {}
    showToast(info)
    notifyModalOpen.value = false
  } catch (err) {
    showToast(err?.message || 'Gagal mengaktifkan mode rapor.')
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
      const readyCards = classCards.filter((c) => ['validated', 'forwarded_to_tu', 'published'].includes(c.status)).length
      const kelengkapan = studentCount > 0 ? Math.min(100, Math.round((readyCards / studentCount) * 100)) : 0
      const waliKelas = classCards[0]?.homeroomTeacher?.name || teacherNameById.get(String(cls.homeroomTeacherId || '')) || '-'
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

const loadAlumniData = async () => {
  loadingAlumni.value = true
  errorMessage.value = ''
  try {
    const params = new URLSearchParams({ page: '1', limit: '100' })
    if (alumniGraduationYear.value) params.set('graduationYear', alumniGraduationYear.value)
    if (alumniSearch.value) params.set('search', alumniSearch.value)
    const res = await http(`/alumni?${params.toString()}`)
    alumniRows.value = extractList(res)
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat data alumni.'
  } finally {
    loadingAlumni.value = false
  }
}

const openAlumniClassModal = (group) => { alumniClassModal.value = group }

const openAlumniMetaModal = (item) => {
  alumniMetaModal.value = {
    open: true,
    studentId: item.studentId,
    studentName: item.name || '',
    sklNumber: item.graduation?.sklNumber || '',
    certificateNumber: item.graduation?.certificateNumber || '',
    graduationDate: item.graduation?.graduationDate || '',
    notes: item.graduation?.notes || '',
  }
}

const saveAlumniMeta = async () => {
  savingAlumniMeta.value = true
  try {
    const body = {}
    if (alumniMetaModal.value.sklNumber) body.sklNumber = alumniMetaModal.value.sklNumber
    if (alumniMetaModal.value.certificateNumber) body.certificateNumber = alumniMetaModal.value.certificateNumber
    if (alumniMetaModal.value.graduationDate) body.graduationDate = alumniMetaModal.value.graduationDate
    if (alumniMetaModal.value.notes) body.notes = alumniMetaModal.value.notes

    await http(`/alumni/${alumniMetaModal.value.studentId}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
    alumniMetaModal.value.open = false
    showToast('Nomor SKL & Ijazah tersimpan.')
    await loadAlumniData()
    if (alumniClassModal.value) {
      alumniClassModal.value = alumniClassGroups.value.find((g) => g.key === alumniClassModal.value.key) || null
    }
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan nomor dokumen.')
  } finally {
    savingAlumniMeta.value = false
  }
}

const fetchCertificateDoc = async (studentId, type) => {
  const res = await http(`/alumni/${studentId}/print?type=${encodeURIComponent(type)}`, {
    method: 'POST',
    body: JSON.stringify({ type }),
  })
  return normalizeCertificateDoc(res)
}

const openCertificatePrint = async (studentId, type) => {
  try {
    failedPhotoKeys.value = new Set()
    const doc = await fetchCertificateDoc(studentId, type)
    await hydrateStudentPhotos([doc?.student?.studentId || studentId])
    certificateBatchMeta.value = {
      className: doc?.graduation?.className || alumniClassModal.value?.className || '',
      graduationYear: doc?.graduation?.graduationYear || alumniClassModal.value?.graduationYear || '',
    }
    certificatePrintList.value = [doc]
    showToast(`Dokumen ${type.toUpperCase()} siap dicetak.`)
  } catch (err) {
    showToast(err?.message || 'Gagal menyiapkan dokumen cetak.')
  }
}

const printClassCertificates = async (groupOrItems, type) => {
  const items = Array.isArray(groupOrItems) ? groupOrItems : groupOrItems?.items || []
  if (items.length === 0) return
  printingBatch.value = true
  try {
    failedPhotoKeys.value = new Set()
    const docs = await Promise.all(items.map((item) => fetchCertificateDoc(item.studentId, type)))
    await hydrateStudentPhotos(docs.map((d) => d?.student?.studentId))
    certificateBatchMeta.value = {
      className: groupOrItems?.className || docs[0]?.graduation?.className || '',
      graduationYear: groupOrItems?.graduationYear || docs[0]?.graduation?.graduationYear || '',
    }
    certificatePrintList.value = docs
    showToast(`${docs.length} dokumen ${type.toUpperCase()} 1 kelas siap dicetak.`)
  } catch (err) {
    showToast(err?.message || 'Gagal menyiapkan cetak massal 1 kelas.')
  } finally {
    printingBatch.value = false
  }
}

const openSettingsModal = async () => {
  nomenklaturForm.value = schoolProfileCache.value.nomenklaturKementerian || DEFAULT_NOMENKLATUR
  try {
    const [settingsRes] = await Promise.all([
      getReportCardSettings(),
      fetchSchoolProfileFromApi(),
    ])
    const data = settingsRes?.data || settingsRes || {}
    settingsForm.value = {
      endorsementPlace: String(data.endorsementPlace ?? ''),
      endorsementDate: String(data.endorsementDate ?? ''),
      principalTitle: String(data.principalTitle ?? 'Kepala Sekolah'),
      principalName: String(data.principalName ?? ''),
      principalNip: String(data.principalNip ?? ''),
      principalSignature: String(data.principalSignature ?? ''),
    }
    nomenklaturForm.value = schoolProfileCache.value.nomenklaturKementerian || DEFAULT_NOMENKLATUR
  } catch {}
  settingsModalOpen.value = true
}

const uploadNationalAsset = async (kind, file) => {
  const slug = resolveActiveSlug()
  if (!slug || !file) return
  if (file.size > 2 * 1024 * 1024) {
    showToast('Ukuran file maksimal 2 MB.')
    return
  }

  savingAsset.value = kind
  try {
    const token = readAuthToken(slug)
    const formData = new FormData()
    const fieldName = kind === 'garuda' ? 'logoGaruda' : 'logoTutWuriHandayani'
    const endpoint = kind === 'garuda' ? '/school-profile/logo-garuda' : '/school-profile/logo-tut-wuri'
    formData.append(fieldName, file)

    const headers = {}
    if (token) headers.Authorization = `Bearer ${token}`

    const res = await fetch(`${resolveApiBaseUrl()}/api/v1/${encodeURIComponent(slug)}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData,
    })
    const payload = await res.json().catch(() => null)
    if (!res.ok) {
      throw new Error(payload?.error?.message || payload?.message || 'Gagal upload logo.')
    }

    applySchoolProfilePayload(payload?.data || payload)
    showToast(kind === 'garuda' ? 'Logo Garuda diperbarui.' : 'Logo Tut Wuri Handayani diperbarui.')
  } catch (err) {
    showToast(err?.message || 'Gagal upload aset logo.')
  } finally {
    savingAsset.value = ''
  }
}

const onAssetFileChange = async (event, kind) => {
  const input = event?.target
  const file = input?.files?.[0]
  if (file) await uploadNationalAsset(kind, file)
  if (input) input.value = ''
}

const resetNationalAssets = async () => {
  savingAsset.value = 'reset'
  try {
    const res = await http('/school-profile', {
      method: 'PATCH',
      body: JSON.stringify({
        logoGaruda: null,
        logoTutWuriHandayani: null,
        nomenklaturKementerian: DEFAULT_NOMENKLATUR,
      }),
    }).catch(() => null)

    applySchoolProfilePayload({
      ...(res?.data || res || {}),
      logoGaruda: '',
      logoTutWuriHandayani: '',
      nomenklaturKementerian: DEFAULT_NOMENKLATUR,
    })
    nomenklaturForm.value = DEFAULT_NOMENKLATUR
    showToast('Logo nasional & nomenklatur direset ke default.')
  } catch (err) {
    showToast(err?.message || 'Gagal mereset aset ke default.')
  } finally {
    savingAsset.value = ''
  }
}

const saveSettings = async () => {
  savingSettings.value = true
  try {
    const payload = {
      endorsementPlace: settingsForm.value.endorsementPlace.trim(),
      endorsementDate: settingsForm.value.endorsementDate.trim(),
      principalTitle: settingsForm.value.principalTitle.trim(),
      principalName: settingsForm.value.principalName.trim(),
    }

    const nip = settingsForm.value.principalNip.trim()
    const signature = settingsForm.value.principalSignature.trim()
    if (nip) payload.principalNip = nip
    if (signature) payload.principalSignature = signature

    await updateReportCardSettings(payload)

    const nextNom = nomenklaturForm.value.trim()
    if (nextNom && nextNom !== schoolProfileCache.value.nomenklaturKementerian) {
      const profileRes = await http('/school-profile', {
        method: 'PATCH',
        body: JSON.stringify({ nomenklaturKementerian: nextNom }),
      })
      applySchoolProfilePayload(profileRes?.data || profileRes)
    }

    settingsModalOpen.value = false
    showToast('Pengaturan pengesahan rapor tersimpan.')
  } catch (err) {
    showToast(err?.message || 'Gagal menyimpan pengaturan pengesahan.')
  } finally {
    savingSettings.value = false
  }
}

const openStudentReport = async (card, className = '') => {
  reportBatchMeta.value = {
    className: className || card?.class?.name || '',
    academicYear: card?.academicYear?.year || '',
  }
  reportPrintList.value = [card]
  loadingReportDetail.value = true
  try {
    const res = await getReportCardById(card.id)
    const detail = res?.data || res || card
    reportPrintList.value = [detail]
    reportBatchMeta.value = {
      className: className || detail?.class?.name || '',
      academicYear: detail?.academicYear?.year || '',
    }
  } catch (err) {
    showToast(err?.message || 'Gagal memuat detail rapor siswa.')
  } finally {
    loadingReportDetail.value = false
  }
}

const printClassReports = async (rowOrCards) => {
  const cards = Array.isArray(rowOrCards) ? rowOrCards : rowOrCards?.cards || []
  if (cards.length === 0) return
  printingClassReports.value = true
  loadingReportDetail.value = true
  reportBatchMeta.value = {
    className: rowOrCards?.kelas || cards[0]?.class?.name || '',
    academicYear: cards[0]?.academicYear?.year || '',
  }
  reportPrintList.value = cards
  try {
    const details = await Promise.all(
      cards.map(async (card) => {
        try {
          const res = await getReportCardById(card.id)
          return res?.data || res || card
        } catch {
          return card
        }
      })
    )
    reportPrintList.value = details
    showToast(`${details.length} rapor kelas siap dicetak.`)
  } finally {
    loadingReportDetail.value = false
    printingClassReports.value = false
  }
}

const filteredRows = computed(() => {
  if (statusFilter.value === 'all') return rows.value
  return rows.value.filter((r) => r.status === statusFilter.value)
})

const readyCount = computed(() => rows.value.filter((r) => r.status === 'Siap Terbit').length)

const openDetailLeger = (row) => { detailRow.value = row }
const printBatchLeger = () => {
  if (!filteredRows.value.length) return
  detailRow.value = filteredRows.value[0]
  showToast('Pratinjau leger rombel siap dicetak.')
}

watch(
  () => route.params?.schoolSlug,
  async () => {
    studentPhotoCache.value = new Map()
    failedPhotoKeys.value = new Set()
    loadSchoolProfileCache()
    await Promise.all([fetchSchoolProfileFromApi(), syncServerReportMode(), loadRaporData()])
    if (reportType.value === 'alumni') await loadAlumniData()
  }
)

watch(
  () => [route.query?.mode, route.meta?.reportMode, props.reportMode],
  async () => {
    const next = resolveInitialReportMode()
    if (next !== reportType.value) {
      reportType.value = next
      if (next === 'alumni') await loadAlumniData()
    }
  }
)

onMounted(async () => {
  loadSchoolProfileCache()
  try { lastNotifiedInfo.value = localStorage.getItem(NOTIFY_STORAGE_KEY) || '' } catch {}
  await Promise.all([fetchSchoolProfileFromApi(), syncServerReportMode(), loadRaporData()])
  if (reportType.value === 'alumni') await loadAlumniData()
})

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
  restoreDocumentTitle()
  if (typeof window !== 'undefined') window.removeEventListener('afterprint', restoreDocumentTitle)
})
</script>

<style scoped>
.doc-page {
  width: 100%;
  min-height: 760px;
}

@media print {
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  .doc-page {
    width: 100%;
    min-height: 274mm;
    page-break-after: always;
    break-after: page;
  }

  .doc-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
}
</style>