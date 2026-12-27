<template>
  <div class="bg-background text-text-primary font-body antialiased min-h-screen flex flex-col justify-center p-6 pb-16 selection:bg-primary-soft selection:text-on-primary-soft">
    <main class="w-full max-w-2xl mx-auto bg-surface rounded-2xl border border-border shadow-xl overflow-hidden mb-8">
      <header class="bg-surface-subtle border-b border-border px-5 py-3 flex items-center justify-between gap-4">
        <div class="flex items-center gap-2.5">
          <div class="w-7 h-7 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <Layers class="w-4 h-4" />
          </div>
          <span class="font-headline text-title-md text-text-primary">SIMS</span>
          <span class="text-body-sm text-text-secondary">— Portal Sekolah</span>
        </div>

        <span class="px-3 py-1 rounded-full bg-red-50 border border-red-200 text-error font-mono text-xs font-medium">
          Error 404
        </span>
      </header>

      <section class="p-8 sm:p-12 text-center flex flex-col items-center gap-6">
        <div class="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-soft text-primary border border-blue-100">
          <School class="w-10 h-10" />
          <span class="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-error text-on-error flex items-center justify-center border-2 border-surface shadow-sm">
            <SearchX class="w-4 h-4" />
          </span>
        </div>

        <div class="space-y-2.5 max-w-md">
          <p class="font-mono text-xs text-primary font-semibold tracking-wider">404 • NOT FOUND</p>
          <h1 class="font-headline text-headline-lg text-text-primary leading-tight">
            Data Sekolah Tidak Ditemukan
          </h1>
          <p class="font-body text-body-md text-text-secondary leading-relaxed">
            Maaf, data sekolah atau tautan portal untuk slug <span class="font-mono font-bold text-text-primary">{{ slug }}</span> tidak terdaftar atau sedang tidak aktif di sistem SIMS.
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { Layers, School, SearchX } from 'lucide-vue-next'

const route = useRoute()
const slug = route.params.schoolSlug || 'tidak-dikenal'
</script>
