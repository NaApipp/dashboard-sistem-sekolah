<template>
  <div class="flex flex-col gap-gutter-lg max-w-7xl mx-auto w-full">
    <!-- Page Header -->
    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
      <div>
        <h1 class="font-headline text-headline-md text-text-primary">Kelola Akun Siswa &amp; Guru</h1>
        <p class="font-body text-body-md text-text-secondary">
          Kelola kredensial login portal SIMS, status akun, reset password, dan penghapusan akun terdaftar.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="exportCredentialsCsv"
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
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">ddmmyy</code> (tanggal lahir)
            </span>
            <span>
              <strong>Akun Guru:</strong> Username
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">NIP</code> • Password
              <code class="font-mono text-mono-sm bg-surface px-1.5 py-0.5 rounded border border-primary/20">ddmmyy</code> (tanggal lahir)
            </span>
          </div>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-surface text-on-primary-soft font-label text-label-sm border border-primary/20 shrink-0 self-start md:self-center">
        Reset: POST /accounts/:id/reset-password
      </span>
    </section>

    <div
      v-if="errorMessage"
      role="alert"
      class="px-4 py-3 rounded-xl border border-error/30 bg-error/10 text-error font-body text-body-sm"
    >
      {{ errorMessage }}
    </div>

    <!-- Summary KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Total Pengguna Terdaftar</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-text-primary tabular-nums">{{ totalAccountsCount }}</span>
          <span class="font-label text-label-sm text-text-secondary">{{ studentAccounts.length }} Siswa • {{ staffAccounts.length }} Guru/Staf</span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Akun Siswa Aktif</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-success tabular-nums">{{ activeStudentCount }}</span>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
            {{ pendingStudentCount }} Nonaktif/Pending
          </span>
        </div>
      </article>
      <article class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm flex flex-col gap-1">
        <span class="font-label text-label-sm text-text-secondary">Akun Guru &amp; Staf Aktif</span>
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-headline text-headline-md text-success tabular-nums">{{ activeStaffCount }}</span>
          <span class="px-2 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">
            {{ pendingStaffCount }} Nonaktif/Pending
          </span>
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
            <span class="px-2 py-0.5 rounded-full bg-primary-soft text-on-primary-soft font-mono text-mono-sm tabular-nums">{{ studentAccounts.length }}</span>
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
            <span class="px-2 py-0.5 rounded-full bg-surface text-on-surface-subtle font-mono text-mono-sm tabular-nums">{{ staffAccounts.length }}</span>
          </button>
        </div>

        <button
          type="button"
          @click="pwVisible = !pwVisible"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer self-start sm:self-auto transition-colors"
        >
          <EyeOff v-if="pwVisible" aria-hidden="true" class="w-4 h-4" />
          <Eye v-else aria-hidden="true" class="w-4 h-4" />
          <span>{{ pwVisible ? 'Sembunyikan Info Password' : 'Tampilkan Info Password' }}</span>
        </button>
      </div>

      <!-- Search & Filter Bar -->
      <div class="bg-surface border border-border rounded-xl p-gutter-md shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
        <div class="relative">
          <Search aria-hidden="true" class="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            v-model.trim="searchQuery"
            type="text"
            placeholder="Cari nama, email, NISN, atau NIP..."
            class="w-full pl-9 rounded-md border-border text-body-sm focus:border-primary focus:ring-primary"
          >
        </div>
        <select v-model="statusFilter" aria-label="Filter Status Akun" class="rounded-md border-border text-body-sm focus:border-primary focus:ring-primary">
          <option value="ALL">Semua Status Akun</option>
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
          <option value="Terkunci">Terkunci</option>
          <option value="Belum Dibuat">Belum Dibuat</option>
        </select>
      </div>

      <!-- TAB 1: AKUN SISWA -->
      <section v-if="activeTab === 'siswa'" class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama / Identitas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Peran</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NISN)</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Email</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Password</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-if="loading">
                <td colspan="7" class="px-4 py-8 text-center text-text-secondary">Memuat daftar akun siswa...</td>
              </tr>
              <tr v-else-if="filteredStudents.length === 0">
                <td colspan="7" class="px-4 py-8 text-center text-text-secondary">Tidak ada data akun siswa.</td>
              </tr>
              <tr
                v-else
                v-for="acc in filteredStudents"
                :key="acc.id"
                :class="acc.status !== 'Aktif' ? 'bg-warning-soft/20' : 'hover:bg-surface-subtle/50'"
                class="transition-colors"
              >
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <span :class="acc.avatarClass" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                      {{ acc.initials }}
                    </span>
                    <div>
                      <p class="font-medium text-text-primary">{{ acc.displayName }}</p>
                      <p class="text-text-secondary text-xs">{{ acc.hasRealName ? acc.roleLabel : 'Nama belum tersedia' }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">{{ acc.roleLabel }}</td>
                <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">{{ acc.username }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ acc.email }}</td>
                <td class="px-4 py-3">
                  <code class="font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle">
                    {{ pwVisible ? acc.passwordHint : '••••••••••' }}
                  </code>
                </td>
                <td class="px-4 py-3">
                  <span :class="statusBadgeClass(acc.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                    {{ acc.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right whitespace-nowrap">
                  <div class="inline-flex items-center justify-end gap-2">
                    <button
                      v-if="acc.status !== 'Aktif'"
                      type="button"
                      @click="activateAccount(acc)"
                      class="px-2.5 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                    >
                      Aktifkan
                    </button>
                    <button
                      v-else
                      type="button"
                      @click="deactivateAccount(acc)"
                      class="px-2.5 py-1 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer"
                    >
                      Nonaktifkan
                    </button>
                    <button
                      type="button"
                      @click="openResetModal(acc)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-primary/30 bg-primary-soft text-on-primary-soft hover:bg-primary/15 font-label text-label-sm cursor-pointer"
                    >
                      <KeyRound aria-hidden="true" class="w-3.5 h-3.5" />
                      <span>Reset Password</span>
                    </button>
                    <button
                      type="button"
                      @click="openDeleteModal(acc)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-error/30 bg-error/10 text-error hover:bg-error/15 font-label text-label-sm cursor-pointer"
                    >
                      <Trash2 aria-hidden="true" class="w-3.5 h-3.5" />
                      <span>Hapus Akun</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- TAB 2: AKUN GURU & STAF -->
      <section v-else class="bg-surface border border-border rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-surface-subtle border-b border-border">
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Nama / Identitas</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Peran</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Username (NIP)</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Email</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status Password</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle">Status</th>
                <th class="px-4 py-3 font-label text-label-sm text-on-surface-subtle text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border font-body text-body-sm">
              <tr v-if="loading">
                <td colspan="7" class="px-4 py-8 text-center text-text-secondary">Memuat daftar akun guru &amp; staf...</td>
              </tr>
              <tr v-else-if="filteredStaff.length === 0">
                <td colspan="7" class="px-4 py-8 text-center text-text-secondary">Tidak ada data akun guru &amp; staf.</td>
              </tr>
              <tr
                v-else
                v-for="acc in filteredStaff"
                :key="acc.id"
                :class="acc.status !== 'Aktif' ? 'bg-warning-soft/20' : 'hover:bg-surface-subtle/50'"
                class="transition-colors"
              >
                <td class="px-4 py-3">
                  <div class="flex items-center gap-3">
                    <span :class="acc.avatarClass" class="w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm shrink-0">
                      {{ acc.initials }}
                    </span>
                    <div>
                      <p class="font-medium text-text-primary">{{ acc.displayName }}</p>
                      <p class="text-text-secondary text-xs">{{ acc.hasRealName ? acc.roleLabel : 'Nama belum tersedia' }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-3">{{ acc.roleLabel }}</td>
                <td class="px-4 py-3 font-mono text-mono-sm tabular-nums text-text-primary">{{ acc.username }}</td>
                <td class="px-4 py-3 text-text-secondary">{{ acc.email }}</td>
                <td class="px-4 py-3">
                  <code class="font-mono text-mono-sm px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle">
                    {{ pwVisible ? acc.passwordHint : '••••••••••' }}
                  </code>
                </td>
                <td class="px-4 py-3">
                  <span :class="statusBadgeClass(acc.status)" class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap">
                    {{ acc.status }}
                  </span>
                </td>
                <td class="px-4 py-3 text-right whitespace-nowrap">
                  <div class="inline-flex items-center justify-end gap-2">
                    <button
                      v-if="acc.status !== 'Aktif'"
                      type="button"
                      @click="activateAccount(acc)"
                      class="px-2.5 py-1 rounded-md bg-primary text-on-primary font-label text-label-sm cursor-pointer"
                    >
                      Aktifkan
                    </button>
                    <button
                      v-else
                      type="button"
                      @click="deactivateAccount(acc)"
                      class="px-2.5 py-1 rounded-md border border-border bg-surface hover:bg-surface-subtle font-label text-label-sm text-text-secondary cursor-pointer"
                    >
                      Nonaktifkan
                    </button>
                    <button
                      type="button"
                      @click="openResetModal(acc)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-primary/30 bg-primary-soft text-on-primary-soft hover:bg-primary/15 font-label text-label-sm cursor-pointer"
                    >
                      <KeyRound aria-hidden="true" class="w-3.5 h-3.5" />
                      <span>Reset Password</span>
                    </button>
                    <button
                      type="button"
                      @click="openDeleteModal(acc)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-error/30 bg-error/10 text-error hover:bg-error/15 font-label text-label-sm cursor-pointer"
                    >
                      <Trash2 aria-hidden="true" class="w-3.5 h-3.5" />
                      <span>Hapus Akun</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- MODAL: RESET PASSWORD AKUN -->
    <div
      v-if="activeModal === 'reset' && targetAccount"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-text-primary">Reset Password Akun</h2>
            <p class="font-body text-body-sm text-text-secondary">
              {{ targetAccount.displayName }} ({{ targetAccount.username }})
            </p>
          </div>
          <button type="button" @click="closeModals" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <form @submit.prevent="submitResetPassword" class="flex flex-col gap-3">
          <div>
            <label class="block font-label text-label-sm text-text-secondary mb-1">
              Password Baru (opsional, 6 digit <code class="font-mono text-xs">ddmmyy</code>)
            </label>
            <input
              v-model.trim="resetForm.newPassword"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="Kosongkan untuk pakai tanggal_lahir"
              class="w-full rounded-md border-border font-mono text-body-sm focus:border-primary focus:ring-primary"
            >
            <p class="text-xs text-text-secondary mt-1">
              Jika dikosongkan, backend mereset ke <code class="font-mono">tanggal_lahir</code> guru/siswa dan me-revoke seluruh sesi aktif.
            </p>
          </div>

          <label class="inline-flex items-center gap-2 font-body text-body-sm text-text-primary cursor-pointer">
            <input
              v-model="resetForm.mustSetPassword"
              type="checkbox"
              class="rounded border-border text-primary focus:ring-primary"
            >
            <span>Wajib ganti password saat login pertama (<code>mustSetPassword</code>)</span>
          </label>

          <div class="flex justify-end gap-2 pt-2 border-t border-border">
            <button type="button" @click="closeModals" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
            <button
              type="submit"
              :disabled="actionSubmitting"
              class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer disabled:opacity-50"
            >
              {{ actionSubmitting ? 'Memproses...' : 'Reset Password' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- MODAL: HAPUS AKUN -->
    <div
      v-if="activeModal === 'delete' && targetAccount"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60 backdrop-blur-sm"
    >
      <div class="bg-surface border border-border rounded-2xl shadow-xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md">
        <div class="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 class="font-headline text-title-lg text-error">Hapus Akun</h2>
            <p class="font-body text-body-sm text-text-secondary">
              {{ targetAccount.displayName }} ({{ targetAccount.username }})
            </p>
          </div>
          <button type="button" @click="closeModals" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>

        <p class="font-body text-body-sm text-text-secondary">
          Tindakan ini akan menghapus akun pengguna. Jika endpoint <code class="font-mono text-xs">DELETE /accounts/:id</code> belum tersedia di backend, sistem akan mencoba menonaktifkan akun atau memberi tahu jalur penghapusan data induk.
        </p>

        <div class="flex justify-end gap-2 pt-2 border-t border-border">
          <button type="button" @click="closeModals" class="px-4 py-2 rounded-md border border-border font-label text-label-md cursor-pointer">Batal</button>
          <button
            type="button"
            :disabled="actionSubmitting"
            @click="submitDeleteAccount"
            class="px-4 py-2 rounded-md bg-error text-white font-label text-label-md cursor-pointer disabled:opacity-50"
          >
            {{ actionSubmitting ? 'Menghapus...' : 'Ya, Hapus Akun' }}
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
            <p class="font-body text-body-sm text-text-secondary">Pembuatan akun otomatis dibuat saat tambah Guru / Siswa.</p>
          </div>
          <button type="button" @click="closeModals" aria-label="Tutup modal" class="p-1 rounded-md text-text-secondary hover:bg-surface-subtle cursor-pointer">
            <X aria-hidden="true" class="w-5 h-5" />
          </button>
        </div>
        <p class="font-body text-body-sm text-text-secondary">
          Gunakan menu <strong>Guru &amp; Staf</strong>, <strong>Siswa</strong>, atau <strong>Impor Excel</strong> untuk membuat akun baru beserta kredensial awal.
        </p>
        <div class="flex justify-end pt-2 border-t border-border">
          <button type="button" @click="closeModals" class="px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-md cursor-pointer">Tutup</button>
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
  KeyRound,
  Trash2,
  X,
  CheckCircle2,
} from 'lucide-vue-next'
import { http } from '../../services/http'
import { getAccounts, updateAccount } from '../../services/api/account'

const ROLE_LABELS = {
  student: 'Siswa',
  teacher: 'Guru',
  admin: 'Admin',
  principal: 'Kepala Sekolah',
}

const activeTab = ref('siswa')
const activeModal = ref(null)
const targetAccount = ref(null)
const pwVisible = ref(false)
const searchQuery = ref('')
const statusFilter = ref('ALL')
const loading = ref(false)
const actionSubmitting = ref(false)
const errorMessage = ref('')

const resetForm = ref({
  newPassword: '',
  mustSetPassword: true,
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
  }, 3000)
}

const activeStudentCount = computed(() => studentAccounts.value.filter((a) => a.status === 'Aktif').length)
const pendingStudentCount = computed(() => studentAccounts.value.filter((a) => a.status !== 'Aktif').length)
const activeStaffCount = computed(() => staffAccounts.value.filter((a) => a.status === 'Aktif').length)
const pendingStaffCount = computed(() => staffAccounts.value.filter((a) => a.status !== 'Aktif').length)
const totalAccountsCount = computed(() => studentAccounts.value.length + staffAccounts.value.length)

const closeModals = () => {
  activeModal.value = null
  targetAccount.value = null
}

const loadAccounts = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const [accRes, studentsRes, teachersRes] = await Promise.all([
      getAccounts({ limit: 100 }),
      http('/students?limit=100').catch(() => null),
      http('/teachers?limit=100').catch(() => null),
    ])

    const list = Array.isArray(accRes) ? accRes : (accRes?.data || accRes?.items || [])
    const studentRows = Array.isArray(studentsRes) ? studentsRes : (studentsRes?.data || studentsRes?.items || [])
    const teacherRows = Array.isArray(teachersRes) ? teachersRes : (teachersRes?.data || teachersRes?.items || [])

    const nameByUserId = new Map()
    const nameByIdentifier = new Map()

    for (const row of [...studentRows, ...teacherRows]) {
      const fullName = String(row?.name || row?.nama || '').trim()
      if (!fullName) continue
      if (row?.userId) nameByUserId.set(String(row.userId), fullName)
      const ident = String(row?.nisn || row?.nip || row?.identifier || '').trim()
      if (ident) nameByIdentifier.set(ident, fullName)
    }

    const students = []
    const staff = []

    list.forEach((acc) => {
      const id = String(acc.id || acc._id || '')
      const role = String(acc.role || '').toLowerCase()
      const identifier = String(acc.identifier || acc.username || '').trim()
      const fallbackName = nameByUserId.get(id) || nameByIdentifier.get(identifier) || ''
      const apiName = acc.name && String(acc.name).trim() ? String(acc.name).trim() : ''
      const displayName = apiName || fallbackName || acc.email || identifier || 'Tanpa Nama'
      const hasRealName = Boolean(apiName || fallbackName)

      const status =
        acc.status === 'active'
          ? 'Aktif'
          : acc.status === 'locked'
            ? 'Terkunci'
            : acc.status === 'inactive'
              ? 'Nonaktif'
              : 'Belum Dibuat'

      const formatted = {
        id,
        initials: displayName
          .split(/[\s@._-]+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((p) => p[0])
          .join('')
          .toUpperCase() || 'U',
        avatarClass: 'bg-primary-soft text-on-primary-soft',
        displayName,
        hasRealName,
        role,
        roleLabel: ROLE_LABELS[role] || acc.role || 'Pengguna',
        username: identifier || '-',
        email: acc.email || '-',
        passwordHint: acc.mustSetPassword ? 'Wajib Set Password (ddmmyy)' : 'Sudah Diatur',
        status,
        raw: acc,
      }

      if (role === 'student') students.push(formatted)
      else staff.push(formatted)
    })

    studentAccounts.value = students
    staffAccounts.value = staff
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
    if (!q) return true
    return (
      r.displayName.toLowerCase().includes(q) ||
      r.username.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.roleLabel.toLowerCase().includes(q)
    )
  })
}

const filteredStudents = computed(() => filterRows(studentAccounts.value))
const filteredStaff = computed(() => filterRows(staffAccounts.value))

const statusBadgeClass = (status) => {
  if (status === 'Belum Dibuat' || status === 'Nonaktif') return 'bg-warning-soft text-on-warning-soft'
  if (status === 'Terkunci') return 'bg-error/10 text-error'
  return 'bg-success-soft text-on-success-soft'
}

const activateAccount = async (acc) => {
  try {
    await updateAccount(acc.id, { status: 'active' })
    acc.status = 'Aktif'
    showToast(`Akun ${acc.displayName} diaktifkan.`)
  } catch (err) {
    showToast(err?.message || 'Gagal mengaktifkan akun.')
  }
}

const deactivateAccount = async (acc) => {
  try {
    await updateAccount(acc.id, { status: 'inactive' })
    acc.status = 'Nonaktif'
    showToast(`Akun ${acc.displayName} dinonaktifkan.`)
  } catch (err) {
    showToast(err?.message || 'Gagal menonaktifkan akun.')
  }
}

const openResetModal = (acc) => {
  targetAccount.value = acc
  resetForm.value = {
    newPassword: '',
    mustSetPassword: true,
  }
  activeModal.value = 'reset'
}

const submitResetPassword = async () => {
  if (!targetAccount.value) return
  const payload = { mustSetPassword: Boolean(resetForm.value.mustSetPassword) }
  if (resetForm.value.newPassword) {
    if (!/^\d{6}$/.test(resetForm.value.newPassword)) {
      showToast('Password baru harus 6 digit angka (ddmmyy).')
      return
    }
    payload.newPassword = resetForm.value.newPassword
  }

  actionSubmitting.value = true
  try {
    await http(`/accounts/${targetAccount.value.id}/reset-password`, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    showToast(`Password ${targetAccount.value.displayName} berhasil direset.`)
    closeModals()
    await loadAccounts()
  } catch (err) {
    showToast(err?.message || 'Gagal mereset password akun.')
  } finally {
    actionSubmitting.value = false
  }
}

const openDeleteModal = (acc) => {
  targetAccount.value = acc
  activeModal.value = 'delete'
}

const submitDeleteAccount = async () => {
  if (!targetAccount.value) return
  actionSubmitting.value = true
  try {
    await http(`/accounts/${targetAccount.value.id}`, { method: 'DELETE' })
    showToast(`Akun ${targetAccount.value.displayName} berhasil dihapus.`)
    closeModals()
    await loadAccounts()
  } catch (err) {
    const status = err?.status
    if (status === 404 || status === 405) {
      showToast('Endpoint DELETE /accounts/:id belum tersedia di backend; hapus lewat data Siswa/Guru atau nonaktifkan akun.')
    } else {
      showToast(err?.message || 'Gagal menghapus akun.')
    }
  } finally {
    actionSubmitting.value = false
  }
}

const exportCredentialsCsv = () => {
  const rows = [...studentAccounts.value, ...staffAccounts.value]
  const header = ['role', 'display_name', 'username', 'email', 'status']
  const lines = [
    header.join(','),
    ...rows.map((r) =>
      [r.role, r.displayName, r.username, r.email, r.status]
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',')
    ),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'rekap_kredensial_sims_2026.csv'
  a.click()
  URL.revokeObjectURL(url)
  showToast('Rekap kredensial (.csv) berhasil diunduh.')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>