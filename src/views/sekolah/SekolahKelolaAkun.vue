<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Kelola Akun Siswa &amp; Guru</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola kredensial login portal SIMS, reset kata sandi, dan buat akun massal dari data induk siswa dan guru.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="showToast('Mengunduh rekap_kredensial_sims_2026.csv')"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-primary cursor-pointer transition-colors"
        >
          <Download aria-hidden="true" class="w-4 h-4" />
          <span>Ekspor Kredensial</span>
        </button>
        <button
          type="button"
          @click="activeModal = 'manual'"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-primary/30 bg-primary-soft text-on-primary-soft hover:bg-primary/15 font-label text-label-sm cursor-pointer transition-colors"
        >
          <UserPlus aria-hidden="true" class="w-4 h-4" />
          <span>Tambah Akun Manual</span>
        </button>
        <button
          type="button"
          @click="activeModal = 'bulk'"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary hover:bg-on-primary-soft font-label text-label-md cursor-pointer shadow-sm transition-colors"
        >
          <Users aria-hidden="true" class="w-4 h-4" />
          <span>Buat Akun Massal</span>
        </button>
      </div>
    </div>

    <!-- Credential Formula Info Banner -->
    <section
      aria-label="Aturan Pembuatan Akun Otomatis"
      class="bg-primary-soft border border-primary/20 rounded-xl p-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
    >
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0 mt-0.5">
          <ShieldCheck aria-hidden="true" class="w-5 h-5" />
        </div>
        <div class="flex flex-col gap-1">
          <h2 class="font-headline text-title-md text-on-primary-soft">Aturan Format Username &amp; Password Default</h2>
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 font-body text-body-sm text-on-primary-soft">
            <span>
              <strong>Akun Siswa:</strong> Username
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">NISN</code> • Password
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">2 Digit Awal NISN + DDMMYYYY</code>
            </span>
            <span>
              <strong>Akun Guru:</strong> Username
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">NIP</code> • Password
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">2 Digit Awal NIP + DDMMYYYY</code>
            </span>
          </div>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-surface text-on-primary-soft font-label text-label-sm border border-primary/20 shrink-0 self-start md:self-center">
        Sesuai Data Induk
      </span>
    </section>

    <!-- Summary KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Total Pengguna Terdaftar</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-text-primary tabular-nums">1.522</span>
          <span class="font-label text-label-sm text-text-secondary">1.428 Siswa • 94 Guru</span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Akun Siswa Aktif</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-success tabular-nums">{{ activeStudentCount }}</span>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
            {{ pendingStudentCount }} Belum Dibuat
          </span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Akun Guru &amp; Staf Aktif</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-success tabular-nums">{{ activeStaffCount }}</span>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
            {{ pendingStaffCount }} Belum Dibuat
          </span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Siap Generate Massal</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-primary tabular-nums">{{ pendingBulkCount }}</span>
          <button type="button" @click="activeModal = 'bulk'" class="font-label text-label-sm text-primary hover:underline cursor-pointer">
            Proses Sekarang →
          </button>
        </div>
      </article>
    </div>

    <!-- Tabs: Akun Siswa vs Akun Guru -->
    <div class="flex flex-col gap-gutter-md">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm border-b border-border pb-3">
        <div role="tablist" aria-label="Kategori Akun" class="inline-flex p-1 rounded-lg bg-surface-subtle border border-border self-start">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'siswa'"
            @click="activeTab = 'siswa'"
            :class="activeTab === 'siswa' ? 'bg-surface text-text-primary shadow-sm' : 'text-on-surface-subtle hover:text-text-primary'"
            class="px-4 py-2 rounded-md font-label text-label-md flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Users aria-hidden="true" class="w-4 h-4 text-primary" />
            <span>Akun Siswa</span>
            <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-mono text-mono-sm tabular-nums">1.428</span>
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'guru'"
            @click="activeTab = 'guru'"
            :class="activeTab === 'guru' ? 'bg-surface text-text-primary shadow-sm' : 'text-on-surface-subtle hover:text-text-primary'"
            class="px-4 py-2 rounded-md font-label text-label-md flex items-center gap-2 cursor-pointer transition-colors"
          >
            <GraduationCap aria-hidden="true" class="w-4 h-4" />
            <span>Akun Guru &amp; Staf</span>
            <span class="px-2 py-0.5 rounded-full bg-surface text-on-surface-subtle font-mono text-mono-sm tabular-nums">94</span>
          </button>
        </div>

        <button
          type="button"
          @click="pwVisible = !pwVisible"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer self-start sm:self-auto transition-colors"
        >
          <EyeOff v-if="pwVisible" aria-hidden="true" class="w-4 h-4" />
          <Eye v-else aria-hidden="true" class="w-4 h-4" />
          <span>{{ pwVisible ? 'Sembunyikan Password' : 'Tampilkan Password Default' }}</span>
        </button>
      </div>

      <!-- Search & Filter Bar -->
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
        <div class="relative">
          <Search aria-hidden="true" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            v-model.trim="searchQuery"
            type="text"
            placeholder="Cari nama, NISN, atau NIP..."
            class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
          >
        </div>
        <select v-model="groupFilter" aria-label="Filter Kelompok" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          <option value="ALL">Semua Kelas / Bidang</option>
          <option value="X IPA 1">X IPA 1</option>
          <option value="X IPA 2">X IPA 2</option>
          <option value="XI IPA 2">XI IPA 2</option>
          <option value="XII IPS 1">XII IPS 1</option>
        </select>
        <select v-model="statusFilter" aria-label="Filter Status Akun" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          <option value="ALL">Semua Status Akun</option>
          <option value="Aktif">Aktif</option>
          <option value="Belum Dibuat">Belum Dibuat</option>
          <option value="Terkunci">Terkunci</option>
        </select>
      </div>

      <!-- TAB 1: AKUN SISWA -->
      <section v-if="activeTab === 'siswa'" class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Siswa</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Kelas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NISN)</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tanggal Lahir</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Default</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr
                v-for="acc in filteredStudents"
                :key="acc.id"
                :class="acc.status === 'Belum Dibuat' ? 'bg-warning-soft/20' : 'hover:bg-surface-subtle/50'"
                class="transition-colors"
              >
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <span :class="acc.avatarClass" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                      {{ acc.initials }}
                    </span>
                    <div>
                      <p class="font-medium text-text-primary">{{ acc.name }}</p>
                      <p class="text-text-secondary">{{ acc.subtitle }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">{{ acc.group }}</td>
                <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">{{ acc.username }}</td>
                <td class="px-4 py-3 tabular-nums">{{ acc.dobLabel }}</td>
                <td class="px-4 py-3">
                  <code class="font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle">
                    {{ pwVisible ? acc.password : '••••••••••' }}
                  </code>
                </td>
                <td class="px-4 py-3">
                  <span :class="statusBadgeClass(acc.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                    {{ acc.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                  <template v-if="acc.status === 'Belum Dibuat'">
                    <button
                      type="button"
                      @click="activateAccount(acc)"
                      class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                    >
                      Buat Akun
                    </button>
                  </template>
                  <template v-else-if="acc.status === 'Terkunci'">
                    <button
                      type="button"
                      @click="unlockAccount(acc)"
                      class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Buka Kunci
                    </button>
                  </template>
                  <template v-else>
                    <button
                      type="button"
                      @click="showToast(`Password ${acc.name} direset ke ${acc.password}`)"
                      class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Reset Sandi
                    </button>
                    <button
                      type="button"
                      @click="showToast(`Akun ${acc.name} dinonaktifkan`)"
                      class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer"
                    >
                      Nonaktifkan
                    </button>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span class="font-body text-body-sm text-text-secondary">Menampilkan 1–{{ filteredStudents.length }} dari 1.428 akun siswa</span>
          <div class="flex items-center gap-1">
            <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary cursor-pointer">Sebelumnya</button>
            <button type="button" class="px-3 py-1 rounded-md bg-primary text-on-primary text-label-sm cursor-pointer">1</button>
            <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">2</button>
            <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">Berikutnya</button>
          </div>
        </div>
      </section>

      <!-- TAB 2: AKUN GURU & STAF -->
      <section v-else class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama Guru / Staf</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Bidang / Tugas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NIP)</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Tanggal Lahir</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Password Default</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr
                v-for="acc in filteredStaff"
                :key="acc.id"
                :class="acc.status === 'Belum Dibuat' ? 'bg-warning-soft/20' : 'hover:bg-surface-subtle/50'"
                class="transition-colors"
              >
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <span :class="acc.avatarClass" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                      {{ acc.initials }}
                    </span>
                    <div>
                      <p class="font-medium text-text-primary">{{ acc.name }}</p>
                      <p class="text-text-secondary">{{ acc.subtitle }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">{{ acc.group }}</td>
                <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">{{ acc.username }}</td>
                <td class="px-4 py-3 tabular-nums">{{ acc.dobLabel }}</td>
                <td class="px-4 py-3">
                  <code class="font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle">
                    {{ pwVisible ? acc.password : '••••••••••' }}
                  </code>
                </td>
                <td class="px-4 py-3">
                  <span :class="statusBadgeClass(acc.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                    {{ acc.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                  <template v-if="acc.status === 'Belum Dibuat'">
                    <button
                      type="button"
                      @click="activateAccount(acc)"
                      class="px-3 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                    >
                      Buat Akun
                    </button>
                  </template>
                  <template v-else>
                    <button
                      type="button"
                      @click="showToast(`Password ${acc.name} direset ke ${acc.password}`)"
                      class="font-label text-label-sm text-primary hover:underline cursor-pointer"
                    >
                      Reset Sandi
                    </button>
                    <button
                      type="button"
                      @click="showToast(`Akun ${acc.name} dinonaktifkan`)"
                      class="font-label text-label-sm text-text-secondary hover:underline cursor-pointer"
                    >
                      Nonaktifkan
                    </button>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="px-4 py-3 border-t border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span class="font-body text-body-sm text-text-secondary">Menampilkan 1–{{ filteredStaff.length }} dari 94 akun guru &amp; staf</span>
          <div class="flex items-center gap-1">
            <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-secondary cursor-pointer">Sebelumnya</button>
            <button type="button" class="px-3 py-1 rounded-md bg-primary text-on-primary text-label-sm cursor-pointer">1</button>
            <button type="button" class="px-3 py-1 rounded-md border border-border text-label-sm text-text-primary cursor-pointer">Berikutnya</button>
          </div>
        </div>
      </section>
    </div>

    <!-- MODAL: BUAT AKUN MASSAL -->
    <div
      v-if="activeModal === 'bulk'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Buat Akun Massal</h2>
            <p class="font-body text-body-sm text-text-secondary">Generate akun login otomatis sesuai data induk siswa &amp; guru.</p>
          </div>
          <button type="button" @click="activeModal = null" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <div class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">Target Pembuatan Akun</label>
            <select v-model="bulkTarget" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
              <option value="all">Semua Data Baru ({{ pendingStudentCount }} Siswa + {{ pendingStaffCount }} Guru = {{ pendingBulkCount }} Akun)</option>
              <option value="siswa">Hanya Siswa Belum Punya Akun ({{ pendingStudentCount }} Siswa)</option>
              <option value="guru">Hanya Guru Belum Punya Akun ({{ pendingStaffCount }} Guru)</option>
              <option value="reset">Reset &amp; Sinkronisasi Semua Akun ke Password Default</option>
            </select>
          </div>

          <div class="rounded-xl bg-surface-subtle border border-border p-3 flex flex-col gap-2">
            <span class="font-label text-label-sm text-text-primary">Pratinjau Rumus Kredensial Otomatis</span>
            <div class="grid grid-cols-1 gap-1.5 font-body text-body-sm text-on-surface-subtle">
              <div class="flex items-center justify-between bg-surface px-3 py-2 rounded-md border border-border">
                <span><strong>Siswa</strong> (NISN <span class="font-mono text-mono-sm">0095512088</span>, 03-11-2010)</span>
                <code class="font-mono text-mono-sm text-primary">0003112010</code>
              </div>
              <div class="flex items-center justify-between bg-surface px-3 py-2 rounded-md border border-border">
                <span><strong>Guru</strong> (NIP <span class="font-mono text-mono-sm">1991030520...</span>, 05-03-1991)</span>
                <code class="font-mono text-mono-sm text-primary">1905031991</code>
              </div>
            </div>
          </div>

          <label class="flex items-center gap-2 font-body text-body-sm text-text-primary cursor-pointer">
            <input v-model="autoDownloadCsv" type="checkbox" class="rounded border-border text-primary focus:ring-primary">
            <span>Unduh rekap kredensial (.csv) otomatis setelah selesai</span>
          </label>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button type="button" @click="activeModal = null" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button
            type="button"
            @click="runBulkCreate"
            class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer flex items-center gap-1.5"
          >
            <Users aria-hidden="true" class="w-4 h-4" />
            <span>Buat {{ pendingBulkCount }} Akun Massal</span>
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL: TAMBAH AKUN MANUAL -->
    <div
      v-if="activeModal === 'manual'"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Tambah Akun Manual</h2>
            <p class="font-body text-body-sm text-text-secondary">Buat kredensial login baru secara satuan untuk siswa, guru, atau staf.</p>
          </div>
          <button type="button" @click="activeModal = null" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <form @submit.prevent="submitManualAccount" class="flex flex-col gap-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="manual-role" class="block font-label text-label-sm text-text-secondary mb-1">Peran Akun</label>
              <select id="manual-role" v-model="manualForm.role" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
                <option value="siswa">Siswa</option>
                <option value="guru">Guru &amp; Staf</option>
                <option value="walikelas">Wali Kelas</option>
                <option value="tu">Admin Sekolah / TU</option>
              </select>
            </div>
            <div>
              <label for="manual-unit" class="block font-label text-label-sm text-text-secondary mb-1">Kelas / Bidang Tugas</label>
              <input id="manual-unit" v-model.trim="manualForm.unit" type="text" required placeholder="Contoh: XI IPA 2 / Matematika" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
            </div>
          </div>

          <div>
            <label for="manual-name" class="block font-label text-label-sm text-text-secondary mb-1">Nama Lengkap</label>
            <input id="manual-name" v-model.trim="manualForm.name" type="text" required placeholder="Contoh: Siti Rahmawati, S.Pd" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="manual-username" class="block font-label text-label-sm text-text-secondary mb-1">Username (NISN / NIP)</label>
              <input id="manual-username" v-model.trim="manualForm.username" @input="syncManualPassword" type="text" required placeholder="Contoh: 0098765432" class="w-full rounded-md border-border font-mono text-mono-sm focus:border-primary focus:ring-primary">
            </div>
            <div>
              <label for="manual-dob" class="block font-label text-label-sm text-text-secondary mb-1">Tanggal Lahir</label>
              <input id="manual-dob" v-model="manualForm.dob" @change="syncManualPassword" type="date" class="w-full rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
            </div>
          </div>

          <div>
            <label for="manual-password" class="block font-label text-label-sm text-text-secondary mb-1">Password Awal</label>
            <input id="manual-password" v-model.trim="manualForm.password" type="text" required class="w-full rounded-md border-border font-mono text-mono-sm focus:border-primary focus:ring-primary">
            <p class="font-body text-label-sm text-text-secondary mt-1">Otomatis terisi sesuai rumus default atau ubah secara manual.</p>
          </div>

          <label class="flex items-center gap-2 font-body text-body-sm text-text-primary cursor-pointer">
            <input v-model="manualForm.forceChange" type="checkbox" class="rounded border-border text-primary focus:ring-primary">
            <span>Wajibkan ganti kata sandi saat login pertama</span>
          </label>

          <div class="flex justify-end gap-2 pt-3 border-t border-border mt-1">
            <button type="button" @click="activeModal = null" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
            <button type="submit" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer flex items-center gap-1.5">
              <UserPlus aria-hidden="true" class="w-4 h-4" />
              <span>Simpan &amp; Buat Akun</span>
            </button>
          </div>
        </form>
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
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import {
  Download,
  UserPlus,
  Users,
  GraduationCap,
  ShieldCheck,
  Eye,
  EyeOff,
  Search,
  X,
  CheckCircle2,
} from 'lucide-vue-next'
import { getAccounts, updateAccount, bulkAccounts } from '../../services/api/account'

const activeTab = ref('siswa')
const activeModal = ref(null)
const pwVisible = ref(false)
const searchQuery = ref('')
const groupFilter = ref('ALL')
const statusFilter = ref('ALL')
const loading = ref(false)
const errorMessage = ref('')

const bulkTarget = ref('all')
const autoDownloadCsv = ref(true)

const pendingStudentCount = ref(42)
const pendingStaffCount = ref(3)
const activeStudentCount = ref(1386)
const activeStaffCount = ref(91)

const pendingBulkCount = computed(() => {
  if (bulkTarget.value === 'siswa') return pendingStudentCount.value
  if (bulkTarget.value === 'guru') return pendingStaffCount.value
  return pendingStudentCount.value + pendingStaffCount.value
})

const studentAccounts = ref([])
const staffAccounts = ref([])

const toast = ref({ visible: false, message: '' })
let toastTimer = null

const showToast = (message) => {
  toast.value = { visible: true, message }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value.visible = false
  }, 2800)
}

const loadAccounts = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const res = await getAccounts()
    const list = Array.isArray(res) ? res : (res?.data || res?.items || [])
    const students = []
    const staff = []

    list.forEach(acc => {
      const formatted = {
        id: acc.id,
        initials: (acc.name || 'U').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
        avatarClass: 'bg-primary-soft text-on-primary-soft',
        name: acc.name || 'Pengguna',
        subtitle: acc.role || 'SIMS User',
        group: acc.group || acc.kelas || 'Umum',
        username: acc.username || acc.nisn || acc.nip || '-',
        dobLabel: acc.dobLabel || '—',
        password: acc.defaultPassword || '••••••••',
        status: acc.status === 'active' ? 'Aktif' : (acc.status === 'locked' ? 'Terkunci' : 'Belum Dibuat'),
        raw: acc,
      }
      if (acc.role === 'siswa' || acc.nisn) {
        students.push(formatted)
      } else {
        staff.push(formatted)
      }
    })

    if (students.length > 0) studentAccounts.value = students
    if (staff.length > 0) staffAccounts.value = staff
  } catch (err) {
    errorMessage.value = err?.message || 'Gagal memuat daftar akun.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadAccounts()
})

const filterRows = (rows) => {
  const q = searchQuery.value.toLowerCase()
  return rows.filter((r) => {
    if (statusFilter.value !== 'ALL' && r.status !== statusFilter.value) return false
    if (groupFilter.value !== 'ALL' && !r.group.includes(groupFilter.value)) return false
    if (!q) return true
    return (
      r.name.toLowerCase().includes(q) ||
      r.username.toLowerCase().includes(q) ||
      r.group.toLowerCase().includes(q)
    )
  })
}

const filteredStudents = computed(() => filterRows(studentAccounts.value))
const filteredStaff = computed(() => filterRows(staffAccounts.value))

const statusBadgeClass = (status) => {
  if (status === 'Belum Dibuat') return 'bg-warning-soft text-on-warning-soft'
  if (status === 'Terkunci') return 'bg-error/10 text-error'
  return 'bg-success-soft text-on-success-soft'
}

const activateAccount = async (acc) => {
  try {
    await updateAccount(acc.id, { status: 'active' })
    acc.status = 'Aktif'
    showToast(`Akun ${acc.name} (${acc.username}) berhasil diaktifkan.`)
  } catch (err) {
    showToast(err?.message || 'Gagal mengaktifkan akun.')
  }
}

const unlockAccount = async (acc) => {
  try {
    await updateAccount(acc.id, { status: 'active' })
    acc.status = 'Aktif'
    showToast(`Akun ${acc.name} berhasil dibuka kuncinya.`)
  } catch (err) {
    showToast(err?.message || 'Gagal membuka kunci akun.')
  }
}

const runBulkCreate = async () => {
  try {
    await bulkAccounts({ target: bulkTarget.value })
    activeModal.value = null
    showToast('Akun massal berhasil diproses.')
    loadAccounts()
  } catch (err) {
    showToast(err?.message || 'Gagal memproses akun massal.')
  }
}

const manualForm = ref({
  role: 'siswa',
  unit: 'XI IPA 2',
  name: '',
  username: '',
  dob: '',
  password: '',
  forceChange: true,
})

const syncManualPassword = () => {
  const digits = manualForm.value.username.replace(/\D/g, '')
  const parts = manualForm.value.dob.split('-')
  if (digits.length >= 2 && parts.length === 3) {
    manualForm.value.password = `${digits.slice(0, 2)}${parts[2]}${parts[1]}${parts[0]}`
  }
}

const submitManualAccount = async () => {
  try {
    await bulkAccounts({
      action: 'create_single',
      ...manualForm.value,
    })
    activeModal.value = null
    showToast('Akun manual berhasil dibuat.')
    loadAccounts()
  } catch (err) {
    showToast(err?.message || 'Gagal membuat akun manual.')
  }
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
