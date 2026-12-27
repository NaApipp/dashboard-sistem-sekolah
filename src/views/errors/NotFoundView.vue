<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-6 pb-16 selection:bg-primary-soft selection:text-on-primary-soft">
    <main class="w-full max-w-2xl mx-auto bg-surface rounded-2xl border border-border shadow-xl overflow-hidden mb-8">
      <header class="bg-surface-subtle border-b border-border px-5 py-3 flex items-center justify-between gap-4">
        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <Layers class="w-4 h-4" />
          </div>
          <span class="font-headline text-title-md text-text-primary">SIMS</span>
          <span class="text-body-sm text-text-secondary">— Sistem Informasi Manajemen Sekolah</span>
        </div>

        <span class="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-warning font-mono text-xs font-medium">
          Error 404
        </span>
      </header>

      <section class="p-8 sm:p-12 text-center flex flex-col items-center gap-6">
        <div class="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-50 text-warning border border-amber-100">
          <FileQuestion class="w-10 h-10" />
        </div>

        <div class="space-y-2.5 max-w-md">
          <p class="font-mono text-xs text-warning font-semibold tracking-wider">404 • PAGE NOT FOUND</p>
          <h1 class="font-headline text-headline-lg text-text-primary leading-tight">
            Halaman Tidak Ditemukan
          </h1>
          <p class="font-body text-body-md text-text-secondary leading-relaxed">
            Maaf, halaman atau tautan yang Anda akses tidak tersedia atau telah dipindahkan ke alamat lain.
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { Layers, FileQuestion } from 'lucide-vue-next'
</script>
