<template>
  <div class="flex flex-col gap-gutter-lg max-w-5xl mx-auto w-full">
    <!-- Header -->
    <div>
      <h1 class="font-headline text-headline-md text-text-primary">
        Panduan &amp; Pusat Bantuan Admin TU
      </h1>
      <p class="font-body text-body-md text-text-secondary">
        Dokumentasi cepat alur impor Excel siswa/guru, pembuatan akun massal, dan dukungan teknis SIMS.
      </p>
    </div>

    <!-- Kartu Panduan -->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
      <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm space-y-2">
        <h2 class="font-headline text-title-md text-text-primary">
          1. Cara Impor Excel Siswa &amp; Guru
        </h2>
        <p class="text-body-sm text-text-secondary">
          Unduh template .xlsx di menu Impor Excel, pastikan kolom NISN/NIP serta Tanggal Lahir (DDMMYYYY) terisi, lalu unggah untuk validasi otomatis.
        </p>
        <router-link
          :to="tenantPath('/sekolah/impor-excel')"
          class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline pt-1"
        >
          <span>Buka Halaman Impor Excel</span>
          <ArrowRight class="w-3.5 h-3.5" aria-hidden="true" />
        </router-link>
      </article>

      <article class="bg-surface border border-border rounded-xl p-gutter-lg shadow-sm space-y-2">
        <h2 class="font-headline text-title-md text-text-primary">
          2. Format Password Akun Massal
        </h2>
        <p class="text-body-sm text-text-secondary">
          Password awal otomatis terbentuk dari 2 digit terakhir NISN/NIP + DDMMYYYY tanggal lahir. Siswa/guru dapat menggantinya via halaman Lupa Password.
        </p>
        <router-link
          :to="tenantPath('/sekolah/akun')"
          class="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline pt-1"
        >
          <span>Buka Kelola Akun</span>
          <ArrowRight class="w-3.5 h-3.5" aria-hidden="true" />
        </router-link>
      </article>
    </section>
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { tenantPath } from '../../router/tenant'
</script>