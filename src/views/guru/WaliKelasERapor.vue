<template>
  <div class="flex flex-col gap-5 print:block print:gap-0">
    <div class="flex flex-col gap-5 print:hidden">
      <!-- Action Header -->
    <section class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="min-w-0">
        <h1 class="font-headline text-headline-md text-text-primary">
          Sistem E-Rapor{{ homeroomClass?.name ? ` — ${homeroomClass.name}` : '' }}
        </h1>
        <p class="font-body text-body-sm text-text-secondary">
          Validasi nilai dan teruskan data E-Rapor kelas perwalian ke Admin TU
        </p>
      </div>
      <div v-if="homeroomClass" class="flex flex-wrap items-center gap-2.5 shrink-0">
        <router-link
          :to="tenantPath('/guru/walikelas/e-rapor/profil')"
          class="px-3.5 py-2 rounded-lg bg-surface hover:bg-surface-subtle border border-border text-text-primary font-label text-label-sm inline-flex items-center gap-1.5 transition-colors"
        >
          <UserCheck class="w-4 h-4 text-primary shrink-0" />
          <span>Profil Rapor</span>
        </router-link>
        <button
          type="button"
          :disabled="busy || !hasValidatedCards || (activeReportMode === 'promotion' && !allDecisionsComplete)"
          :title="!hasValidatedCards ? 'Semua E-Rapor sudah diteruskan ke TU atau diterbitkan' : (activeReportMode === 'promotion' && !allDecisionsComplete ? `Lengkapi keputusan kenaikan (${completeDecisionCount}/${unlockedCards.length} siswa siap diteruskan)` : 'Teruskan E-Rapor kelas ke Admin TU')"
          @click="forwardToTu"
          class="px-4 py-2 rounded-lg bg-primary hover:bg-blue-700 text-on-primary font-label text-label-sm cursor-pointer inline-flex items-center gap-1.5 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send class="w-4 h-4 shrink-0" />
          <span>Teruskan ke TU</span>
        </button>
      </div>
    </section>

    <!-- Active Mode Status Bar -->
    <section class="bg-surface border border-border rounded-xl px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2 font-body text-body-sm">
        <span
          class="px-3 py-1 rounded-full font-label text-label-sm"
          :class="activeReportMode === 'promotion' ? 'bg-warning-soft text-on-warning-soft' : 'bg-primary-soft text-on-primary-soft'"
        >
          {{ activeReportMode === 'promotion' ? 'Mode Kenaikan Kelas' : 'Mode Semesteran' }}
        </span>
        <span v-if="modeLockedByTu" class="font-label text-label-sm text-warning">• Dikunci oleh TU</span>
        <span v-if="modeMessage" class="text-text-secondary">{{ modeMessage }}</span>
        <span v-else-if="activeReportMode === 'promotion'" class="text-text-secondary">
          Lengkapi keputusan kenaikan/kelulusan seluruh siswa sebelum Validasi &amp; Teruskan ke TU.
        </span>
      </div>
      <button
        type="button"
        @click="syncActiveMode"
        class="px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-subtle border border-border text-text-primary font-label text-label-sm cursor-pointer transition-colors"
      >
        Muat Ulang Mode
      </button>
    </section>

    <!-- Conflict Alert (409 / 422) -->
    <div
      v-if="conflictMessage"
      role="alert"
      class="p-4 rounded-xl border border-error/30 bg-red-50 text-error flex flex-wrap items-center justify-between gap-3"
    >
      <p class="font-body text-body-sm">{{ conflictMessage }}</p>
      <button
        type="button"
        @click="syncActiveMode"
        class="px-3 py-1.5 rounded-lg bg-surface border border-error/30 text-error font-label text-label-sm cursor-pointer"
      >
        Sinkronkan Ulang
      </button>
    </div>

    <div v-if="!ctx.contextLoading.value && !homeroomClass" class="p-8 bg-warning-soft/70 border border-warning/30 rounded-xl text-center">
      <p class="font-headline text-title-md text-on-warning-soft">Akses Khusus Wali Kelas</p>
      <p class="font-body text-body-sm text-on-warning-soft/90 mt-1">
        Anda belum ditetapkan sebagai wali kelas pada tahun ajaran aktif.
      </p>
    </div>

    <template v-else>
      <!-- 4 KPI Cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
          <span class="font-label text-label-sm text-text-secondary">Total E-Rapor</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ reportCards.length }}</span>
          <span class="font-body text-label-sm text-text-secondary capitalize">Semester {{ semester }}</span>
        </article>
        <article class="bg-primary-soft/60 border border-primary/20 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-primary-soft">Tervalidasi</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ statusCounts.validated }}</span>
          <span class="font-body text-label-sm text-on-primary-soft">Siap diteruskan ke TU</span>
        </article>
        <article class="bg-warning-soft/70 border border-amber-200 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-warning-soft">Diteruskan ke TU</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ statusCounts.forwarded }}</span>
          <span class="font-body text-label-sm text-on-warning-soft">Menunggu proses TU</span>
        </article>
        <article class="bg-success-soft/70 border border-emerald-200 rounded-xl p-gutter-md flex flex-col gap-1">
          <span class="font-label text-label-sm text-on-success-soft">Sudah Diterbitkan</span>
          <span class="font-headline text-headline-lg text-text-primary tabular-nums">{{ statusCounts.published }}</span>
          <span class="font-body text-label-sm text-on-success-soft">Tampil di portal siswa</span>
        </article>
      </section>

      <!-- Tabel Daftar E-Rapor -->
      <section class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="p-gutter-md md:px-gutter-lg border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Daftar E-Rapor {{ homeroomClass?.name }}</h2>
            <p class="font-body text-body-sm text-text-secondary">
              <template v-if="activeReportMode === 'promotion'">
                Keputusan lengkap: <strong>{{ completeDecisionCount }} / {{ unlockedCards.length }}</strong> siswa siap diteruskan — klik <strong>Simpan</strong> per siswa, lalu <strong>Teruskan ke TU</strong>.
              </template>
              <template v-else>
                Fokus pada kelengkapan nilai mapel, catatan wali, dan rekap ketidakhadiran.
              </template>
            </p>
          </div>
          <select
            v-model="semester"
            @change="loadData"
            aria-label="Pilih semester"
            class="rounded-full border border-border bg-surface-subtle font-label text-label-sm text-text-primary py-1.5 pl-3.5 pr-8 self-start sm:self-auto"
          >
            <option value="ganjil">Ganjil</option>
            <option value="genap">Genap</option>
          </select>
        </div>

        <div v-if="loading" class="p-12 text-center font-body text-body-sm text-text-secondary">
          Memuat E-Rapor...
        </div>
        <div v-else-if="error" class="p-6 font-body text-body-sm text-error">
          {{ error }}
        </div>
        <div v-else-if="reportCards.length > 0" class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle/60 border-b border-border font-label text-label-sm text-on-surface-subtle">
                <th class="py-3 px-4">NISN</th>
                <th class="py-3 px-4">Nama Siswa</th>
                <th class="py-3 px-4 text-center">Mapel</th>
                <th class="py-3 px-4 text-center">Rata-Rata</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-center">Cetak</th>
                <th class="py-3 px-4 text-right">
                  {{ activeReportMode === 'promotion' ? 'Aksi (Kenaikan & Detail)' : 'Aksi' }}
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-for="rc in reportCards" :key="rc.id" class="hover:bg-surface-subtle/40">
                <td class="py-3 px-4 font-mono text-mono-sm text-text-secondary whitespace-nowrap">
                  {{ rc.student?.nisn || '-' }}
                </td>
                <td class="py-3 px-4 font-label text-label-md text-text-primary">
                  {{ rc.student?.name || '-' }}
                </td>
                <td class="py-3 px-4 text-center font-mono text-mono-sm text-text-primary">
                  {{ rc.totalSubjects ?? rc.subjects?.length ?? 0 }}
                </td>
                <td class="py-3 px-4 text-center font-mono text-mono-sm font-semibold text-primary tabular-nums">
                  {{ formatScore(rc.averageScore) }}
                </td>
                <td class="py-3 px-4">
                  <span
                    class="whitespace-nowrap px-2.5 py-0.5 rounded-full font-label text-label-sm"
                    :class="statusBadge(rc.status)"
                  >
                    {{ formatStatus(rc.status) }}
                  </span>
                </td>
                <td class="py-3 px-4 text-center font-mono text-mono-sm text-text-secondary tabular-nums">
                  {{ rc.printCount ?? 0 }}x
                </td>
                <td class="py-3 px-4 text-right">
                  <div class="inline-flex flex-wrap items-center justify-end gap-2">
                    <template v-if="activeReportMode === 'promotion' && getDraft(rc)">
                      <select
                        v-model="getDraft(rc).promotionDecision"
                        :disabled="isCardLocked(rc)"
                        :aria-label="`Status kenaikan ${rc.student?.name || 'siswa'}`"
                        class="rounded-lg border border-border bg-surface font-label text-label-sm text-text-primary py-1 pl-2.5 pr-7 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <option value="">— Pilih —</option>
                        <option value="naik_kelas">Naik Kelas</option>
                        <option value="tinggal_kelas">Tinggal Kelas</option>
                        <option value="lulus">Lulus</option>
                        <option value="tidak_lulus">Tidak Lulus</option>
                      </select>
                      <input
                        v-if="getDraft(rc).promotionDecision === 'naik_kelas'"
                        v-model.trim="getDraft(rc).targetClass"
                        :disabled="isCardLocked(rc)"
                        type="text"
                        placeholder="Kelas tujuan"
                        class="w-28 rounded-lg border border-border bg-background font-body text-label-sm py-1 px-2 disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </template>
                    <button
                      type="button"
                      @click="openDetail(rc)"
                      class="px-2.5 py-1 rounded-md bg-surface-subtle hover:bg-border/60 font-label text-label-sm text-text-primary cursor-pointer"
                    >
                      Detail
                    </button>
                    <span
                      v-if="isCardLocked(rc)"
                      class="px-2.5 py-1 rounded-md bg-surface-subtle font-label text-label-sm text-text-muted"
                      title="E-Rapor sudah diteruskan ke TU atau diterbitkan"
                    >
                      Terkunci
                    </span>
                    <button
                      v-else
                      type="button"
                      :disabled="busy"
                      @click="saveSingle(rc)"
                      class="px-2.5 py-1 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-primary cursor-pointer disabled:opacity-50"
                    >
                      Simpan
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="p-10 text-center font-body text-body-sm text-text-secondary">
          Belum ada E-Rapor tervalidasi untuk kelas ini pada semester terpilih.
        </div>
      </section>
    </template>
    </div>

    <!-- Modal Detail Laporan Hasil Belajar (Format SekolahRaporLeger) -->
    <div
      v-if="detailItem"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm print:static print:inset-auto print:block print:p-0 print:bg-white print:backdrop-blur-none"
      @click.self="detailItem = null"
    >
      <div
        role="dialog"
        aria-modal="true"
        class="rapor-print-area bg-white text-black border border-neutral-300 rounded-xl shadow-xl max-w-4xl w-full p-6 sm:p-7 flex flex-col gap-3.5 max-h-[92vh] overflow-y-auto print:static print:rounded-none print:shadow-none print:border-0 print:max-w-none print:max-h-none print:overflow-visible print:p-0 print:gap-3"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-2.5 print:hidden">
          <div class="flex items-center gap-2.5">
            <h2 class="font-headline text-title-lg text-neutral-900">
              {{ activeReportMode === 'promotion' ? 'Rapor Kenaikan Kelas / Kelulusan' : 'Rapor Semesteran' }}
            </h2>
            <span class="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 text-xs font-medium">
              {{ activeReportMode === 'promotion' ? 'Kenaikan Kelas' : 'Semesteran' }}
            </span>
          </div>
          <button
            type="button"
            @click="detailItem = null"
            aria-label="Tutup rapor siswa"
            class="p-1 rounded-md text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div v-if="loadingDetail" class="py-10 text-center text-neutral-600 print:hidden">
          Memuat detail rapor siswa...
        </div>

        <div v-else class="flex flex-col gap-3.5 text-[12px] leading-snug text-neutral-900 print:gap-3 print:text-[11px] print:leading-snug">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[12px] print:grid-cols-2 print:gap-x-8 print:gap-y-0.5 print:text-[11px]">
            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Nama Peserta Didik</span>
              <span>:</span>
              <span class="font-medium">{{ detailItem.student?.name || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Kelas</span>
              <span>:</span>
              <span>{{ detailItem.class?.name || homeroomClass?.name || '-' }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>NISN</span>
              <span>:</span>
              <span class="font-mono">{{ detailItem.student?.nisn || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Fase</span>
              <span>:</span>
              <span>{{ resolvePhase(detailItem.class?.grade || homeroomClass?.grade) }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Sekolah</span>
              <span>:</span>
              <span>{{ detailItem.school?.name || auth.schoolName || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Semester</span>
              <span>:</span>
              <span class="capitalize">{{ detailItem.semester || semester || '-' }}</span>
            </div>

            <div class="grid grid-cols-[118px_10px_1fr]">
              <span>Alamat</span>
              <span>:</span>
              <span>{{ detailItem.student?.address || '-' }}</span>
            </div>
            <div class="grid grid-cols-[110px_10px_1fr]">
              <span>Tahun Pelajaran</span>
              <span>:</span>
              <span>{{ detailItem.academicYear?.year || ctx.activeAcademicYear.value?.year || '-' }}</span>
            </div>
          </div>

          <table class="w-full border-collapse border border-neutral-800 text-[12px] print:text-[10.5px] break-inside-avoid">
            <thead>
              <tr class="rapor-thead bg-neutral-300 text-neutral-900">
                <th class="border border-neutral-800 px-2 py-1.5 w-11 text-center font-semibold print:py-1">No</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold print:py-1 print:px-2">Mata Pelajaran</th>
                <th class="border border-neutral-800 px-2 py-1.5 w-20 text-center font-semibold print:py-1">Nilai Akhir</th>
                <th class="border border-neutral-800 px-3 py-1.5 text-left font-semibold print:py-1 print:px-2">Capaian Kompetensi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(sub, idx) in detailItem.subjects || []" :key="sub.subjectId || idx">
                <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums print:py-1">{{ idx + 1 }}</td>
                <td class="border border-neutral-800 px-3 py-1.5 print:py-1 print:px-2">{{ sub.subjectName || sub.subjectCode || '-' }}</td>
                <td class="border border-neutral-800 px-2 py-1.5 text-center tabular-nums print:py-1">{{ sub.finalScore ?? '-' }}</td>
                <td class="border border-neutral-800 px-3 py-1.5 print:py-1 print:px-2">{{ sub.description || '-' }}</td>
              </tr>
              <tr v-if="!detailItem.subjects || detailItem.subjects.length === 0">
                <td colspan="4" class="border border-neutral-800 px-3 py-3 text-center text-neutral-600">
                  Belum ada rincian nilai mapel.
                </td>
              </tr>
            </tbody>
          </table>

          <table class="w-full border-collapse border border-neutral-800 text-[12px] print:text-[10.5px] break-inside-avoid">
            <thead>
              <tr class="rapor-thead bg-neutral-300 text-neutral-900">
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

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-start print:grid-cols-2 print:gap-4 break-inside-avoid">
            <table class="w-full max-w-sm border-collapse border border-neutral-800 text-[12px] print:text-[10.5px]">
              <thead>
                <tr class="rapor-thead bg-neutral-300 text-neutral-900">
                  <th colspan="2" class="border border-neutral-800 px-3 py-1 text-center font-semibold print:py-1">
                    Ketidakhadiran
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Sakit</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ detailItem.attendanceSummary?.sakit ?? 0 }} hari
                  </td>
                </tr>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Izin</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ detailItem.attendanceSummary?.izin ?? 0 }} hari
                  </td>
                </tr>
                <tr>
                  <td class="border border-neutral-800 px-3 py-1 print:py-0.5 print:px-2">Tanpa Keterangan</td>
                  <td class="border border-neutral-800 px-3 py-1 text-center tabular-nums print:py-0.5 print:px-2">
                    {{ detailItem.attendanceSummary?.alpa ?? 0 }} hari
                  </td>
                </tr>
              </tbody>
            </table>

            <div class="flex flex-col gap-1.5 text-[12px] md:pl-4 print:text-[10.5px] print:pl-2 print:gap-1.5">
              <div>
                <span class="font-semibold">Tempat, Tanggal rapor: </span>
                <span>
                  {{ detailItem.administration?.endorsementPlace || settings.endorsementPlace || '-' }},
                  {{ detailItem.administration?.endorsementDate || settings.endorsementDate || '-' }}
                </span>
              </div>
              <div class="border border-neutral-300 rounded p-2 bg-neutral-50 print:p-1.5">
                <span class="font-semibold block mb-0.5">Catatan Wali Kelas:</span>
                <span>{{ detailItem.homeroomNotes || '-' }}</span>
              </div>
              <div
                v-if="activeReportMode === 'promotion'"
                class="border border-neutral-800 rounded p-2 bg-neutral-100 print:p-1.5"
              >
                <span class="font-semibold block mb-0.5">Keputusan:</span>
                <span>{{ promotionDecisionText }}</span>
              </div>
            </div>
          </div>

          <div class="pt-4 text-[12px] flex flex-col gap-5 print:pt-4 print:text-[10.5px] print:gap-4 break-inside-avoid">
            <div class="grid grid-cols-2 gap-6 text-center">
              <div class="flex flex-col items-center">
                <p class="mb-10 print:mb-7">TTD Orang Tua Peserta Didik</p>
                <p class="font-medium underline">
                  {{ detailItem.student?.parents?.fatherName || detailItem.student?.parents?.motherName || '..........................' }}
                </p>
              </div>
              <div class="flex flex-col items-center">
                <p class="mb-10 print:mb-7">TTD Wali Kelas</p>
                <p class="font-medium underline">{{ detailItem.homeroomTeacher?.name || auth.displayName || '-' }}</p>
                <p class="text-[11px] text-neutral-600 font-mono print:text-[9px]">
                  NIP. {{ detailItem.homeroomTeacher?.nip || '-' }}
                </p>
              </div>
            </div>

            <div class="flex flex-col items-center text-center">
              <p class="mb-1 print:mb-0.5">TTD Kepala Sekolah</p>
              <img
                v-if="detailItem.administration?.principalSignature || settings.principalSignature"
                :src="detailItem.administration?.principalSignature || settings.principalSignature"
                alt="Tanda tangan Kepala Sekolah"
                class="h-10 object-contain mb-0.5 print:h-8"
              />
              <div v-else class="h-8 print:h-6" />
              <p class="font-medium underline">{{ detailItem.administration?.principalName || settings.principalName || '-' }}</p>
              <p class="text-[11px] text-neutral-600 font-mono print:text-[9px]">
                NIP. {{ detailItem.administration?.principalNip || settings.principalNip || '-' }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap justify-end gap-2 pt-3 border-t border-neutral-200 print:hidden">
          <button
            type="button"
            @click="detailItem = null"
            class="px-4 py-2 rounded-md border border-neutral-300 font-label text-label-md cursor-pointer"
          >
            Tutup
          </button>
          <button
            v-if="!isCardLocked(detailItem)"
            type="button"
            :disabled="busy"
            @click="saveSingle(detailItem)"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary text-primary hover:bg-primary-soft font-label text-label-md cursor-pointer disabled:opacity-50"
          >
            <Save class="w-4 h-4" aria-hidden="true" />
            <span>Simpan</span>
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
  </div>
</template>

<script setup>
import { ref, reactive, computed, inject, watch, onMounted } from 'vue'
import { Printer, Save, Send, UserCheck, X } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { tenantPath } from '../../router/tenant'
import {
  getReportCards,
  getReportCardById,
  getReportCardMode,
  getReportCardSettings,
  validateHomeroomReportCards,
  forwardHomeroomReportCardsToTu,
  readCachedReportMode,
  writeCachedReportMode,
  normalizeReportMode,
} from '../../services/api/eRapor'

const auth = useAuthStore()
const ui = inject('guruUI')
const ctx = inject('guruContext')
const homeroomClass = computed(() => ctx.homeroomClass.value)

const activeReportMode = ref(readCachedReportMode() || 'semester')
const modeLockedByTu = ref(false)
const modeMessage = ref('')
const conflictMessage = ref('')

const semester = ref('ganjil')
const reportCards = ref([])
const decisionDrafts = reactive({})
const loading = ref(true)
const busy = ref(false)
const error = ref('')
const detailItem = ref(null)
const loadingDetail = ref(false)
const settings = reactive({
  raporMode: 'semester',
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

const statusCounts = computed(() => {
  const c = { validated: 0, forwarded: 0, published: 0 }
  reportCards.value.forEach((r) => {
    const st = String(r.status || '').trim().toLowerCase()
    if (st === 'published') c.published += 1
    else if (st === 'forwarded_to_tu' || st === 'forwarded') c.forwarded += 1
    else if (st === 'validated') c.validated += 1
  })
  return c
})

function getDraft(rc) {
  const sid = rc?.student?.id || rc?.studentId
  if (!sid) return null
  if (!decisionDrafts[sid]) {
    decisionDrafts[sid] = {
      promotionDecision: rc.promotionDecision || '',
      targetClass: rc.promotionTargetClass || rc.promotion?.targetClassName || '',
    }
  }
  return decisionDrafts[sid]
}

function isCardLocked(rc) {
  const s = String(rc?.status || '').trim().toLowerCase()
  return s === 'forwarded_to_tu' || s === 'forwarded' || s === 'published'
}

const unlockedCards = computed(() => reportCards.value.filter((rc) => !isCardLocked(rc)))
const hasValidatedCards = computed(() => statusCounts.value.validated > 0)

const completeDecisionCount = computed(() => {
  return unlockedCards.value.filter((rc) => {
    const sid = rc.student?.id || rc.studentId
    const draft = decisionDrafts[sid]
    return Boolean(draft?.promotionDecision)
  }).length
})

const allDecisionsComplete = computed(() => {
  if (activeReportMode.value !== 'promotion') return true
  if (unlockedCards.value.length === 0) return true
  return completeDecisionCount.value === unlockedCards.value.length
})

function formatScore(v) {
  if (v === null || v === undefined || Number.isNaN(Number(v))) return '-'
  return Number(v).toFixed(1).replace('.', ',')
}

function formatStatus(st) {
  const s = String(st || '').trim().toLowerCase()
  if (s === 'published') return 'Sudah Diterbitkan'
  if (s === 'forwarded_to_tu' || s === 'forwarded') return 'Diteruskan ke TU'
  if (s === 'validated') return 'Divalidasi'
  return st || '-'
}

function resolvePhase(grade) {
  const g = String(grade || '').trim()
  if (g === '10' || g.toUpperCase() === 'X') return 'E'
  if (g === '11' || g === '12' || ['XI', 'XII'].includes(g.toUpperCase())) return 'F'
  return '-'
}

function getRawDecision(card) {
  return (
    card?.promotionDecision ||
    card?.promotion?.decision ||
    card?.promotionStatus ||
    card?.decision ||
    ''
  )
}

function formatDecisionLabel(card) {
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
  const card = detailItem.value
  const draft = card ? getDraft(card) : null
  const label = formatDecisionLabel(
    draft?.promotionDecision
      ? { ...card, promotionDecision: draft.promotionDecision, promotionTargetClass: draft.targetClass }
      : card
  )
  if (label === '-') {
    return 'Belum ditetapkan oleh wali kelas.'
  }
  return `Berdasarkan pencapaian seluruh kompetensi, peserta didik ditetapkan: ${label.toUpperCase()}.`
})

async function openDetail(rc) {
  detailItem.value = rc
  loadingDetail.value = true
  try {
    const res = await getReportCardById(rc.id)
    detailItem.value = res?.data || res || rc
  } catch (err) {
    ui.showToast(err?.message || 'Gagal memuat detail rapor siswa.')
  } finally {
    loadingDetail.value = false
  }
}

function triggerBrowserPrint() {
  window.print()
}

function statusBadge(st) {
  const s = String(st || '').trim().toLowerCase()
  if (s === 'published') return 'bg-success-soft text-on-success-soft'
  if (s === 'forwarded_to_tu' || s === 'forwarded') return 'bg-warning-soft text-on-warning-soft'
  return 'bg-primary-soft text-on-primary-soft'
}

function ensureDrafts(list) {
  list.forEach((rc) => {
    const sid = rc.student?.id || rc.studentId
    if (!sid) return
    decisionDrafts[sid] = {
      promotionDecision: rc.promotionDecision || '',
      targetClass: rc.promotionTargetClass || rc.promotion?.targetClassName || '',
    }
  })
}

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
    modeLockedByTu.value = !!data?.lockHomeroomSubmission
    modeMessage.value = data?.message || ''
  } catch {
    const fromSettings = normalizeReportMode(settings.raporMode)
    if (fromSettings) {
      activeReportMode.value = fromSettings
      writeCachedReportMode(fromSettings)
    } else {
      const cached = readCachedReportMode()
      if (cached) activeReportMode.value = cached
    }
  }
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
    const [rcRes, setRes] = await Promise.allSettled([
      getReportCards({ classId, semester: semester.value, limit: 100 }),
      getReportCardSettings(),
    ])
    if (rcRes.status === 'fulfilled') {
      reportCards.value = Array.isArray(rcRes.value) ? rcRes.value : rcRes.value?.data || []
      ensureDrafts(reportCards.value)
    } else {
      error.value = rcRes.reason?.message || 'Gagal memuat E-Rapor.'
    }
    if (setRes.status === 'fulfilled') {
      const data = setRes.value?.data || setRes.value
      if (data) Object.assign(settings, data)
    }
    await syncActiveMode()
  } finally {
    loading.value = false
  }
}

async function handleConflict(err, fallbackMsg) {
  if (err?.status === 409 || err?.status === 422) {
    conflictMessage.value = err.message || 'Mode rapor diubah oleh TU. Mode aktif sedang dimuat ulang.'
    await syncActiveMode()
  }
  ui.showToast(err?.message || fallbackMsg)
}

async function forwardToTu() {
  if (!homeroomClass.value?.id) return
  if (activeReportMode.value === 'promotion' && !allDecisionsComplete.value) {
    ui.showToast('Lengkapi keputusan kenaikan/kelulusan seluruh siswa sebelum meneruskan ke TU.')
    return
  }
  busy.value = true
  conflictMessage.value = ''
  try {
    await forwardHomeroomReportCardsToTu({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
    })
    ui.showToast('E-Rapor kelas berhasil diteruskan ke TU.')
    await loadData()
  } catch (err) {
    await handleConflict(err, 'Gagal meneruskan E-Rapor ke TU.')
  } finally {
    busy.value = false
  }
}

async function saveSingle(rc) {
  if (isCardLocked(rc)) {
    ui.showToast('E-Rapor siswa ini sudah diteruskan ke TU atau diterbitkan sehingga tidak dapat diubah.')
    return
  }
  const sid = rc.student?.id || rc.studentId
  const draft = sid ? decisionDrafts[sid] : null
  if (activeReportMode.value === 'promotion' && !draft?.promotionDecision) {
    ui.showToast('Pilih keputusan kenaikan/kelulusan terlebih dahulu sebelum menyimpan.')
    return
  }

  busy.value = true
  conflictMessage.value = ''
  try {
    const noteEntry = { studentId: sid }
    if (rc.homeroomNotes) noteEntry.homeroomNotes = rc.homeroomNotes
    if (draft?.promotionDecision) noteEntry.promotionDecision = draft.promotionDecision

    await validateHomeroomReportCards({
      classId: homeroomClass.value.id,
      academicYearId: ctx.activeAcademicYear.value?.id || undefined,
      semester: semester.value,
      studentNotes: [noteEntry],
    })

    ui.showToast(`Perubahan E-Rapor ${rc.student?.name || ''} berhasil disimpan. Setelah semua lengkap, klik "Teruskan ke TU".`)
    await loadData()
  } catch (err) {
    await handleConflict(err, 'Gagal menyimpan E-Rapor siswa.')
  } finally {
    busy.value = false
  }
}

onMounted(syncActiveMode)

watch(
  () => homeroomClass.value?.id,
  () => {
    if (ctx.activeAcademicYear.value?.activeSemester) semester.value = ctx.activeAcademicYear.value.activeSemester
    loadData()
  },
  { immediate: true }
)
</script>

<style scoped>
@media print {
  @page {
    size: A4 portrait;
    margin: 12mm;
  }

  .rapor-thead {
    background-color: #d4d4d4 !important;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>
