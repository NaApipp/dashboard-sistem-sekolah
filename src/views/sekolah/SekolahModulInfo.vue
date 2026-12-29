<template>
  <div class="space-y-6">
    <div>
      <h1 class="font-headline text-headline-md text-text-primary">{{ title }}</h1>
      <p class="font-body text-body-md text-text-secondary mt-1">{{ description }}</p>
    </div>

    <section class="bg-surface border border-border rounded-xl p-6 md:p-8 shadow-sm flex flex-col items-start gap-4">
      <div class="w-11 h-11 rounded-lg bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
        <Info class="w-5 h-5" aria-hidden="true" />
      </div>
      <div class="space-y-1.5 max-w-2xl">
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="font-headline text-title-lg text-text-primary">Endpoint Backend Belum Tersedia</h2>
          <span class="px-2.5 py-0.5 rounded-full bg-warning-soft text-on-warning-soft font-label text-label-sm">Segera Hadir</span>
        </div>
        <p class="font-body text-body-sm text-text-secondary leading-relaxed">
          Menu <strong>{{ title }}</strong> sudah disiapkan mengikuti desain Stitch agar struktur navigasi sidebar lengkap dan seragam, tetapi endpoint REST API khusus modul ini belum tersedia pada spesifikasi <code>API Tenant SIMS Documentation v1.0.0</code>.
        </p>
      </div>

      <div v-if="relatedPath" class="pt-1 flex flex-wrap items-center gap-2">
        <router-link
          :to="tenantPath(relatedPath)"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 transition-colors"
        >
          <span>{{ relatedLabel }}</span>
          <ArrowRight class="w-4 h-4" aria-hidden="true" />
        </router-link>
        <router-link
          :to="tenantPath(homePath)"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-border bg-surface text-text-primary font-label text-label-sm hover:bg-surface-subtle transition-colors"
        >
          <span>{{ homeLabel }}</span>
        </router-link>
      </div>
      <div v-else class="pt-1">
        <router-link
          :to="tenantPath(homePath)"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-sm shadow-sm hover:bg-primary/90 transition-colors"
        >
          <span>{{ homeLabel }}</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { tenantPath } from '../../router/tenant'
import { Info, ArrowRight } from 'lucide-vue-next'

const route = useRoute()

const title = computed(() => route.meta?.moduleTitle || 'Modul SIMS')
const description = computed(() => route.meta?.moduleDescription || 'Modul operasional Admin Sekolah / TU.')
const relatedPath = computed(() => route.meta?.relatedPath || '')
const relatedLabel = computed(() => route.meta?.relatedLabel || 'Buka Modul Terkait')
const homePath = computed(() => route.meta?.homePath || '/sekolah/dasbor')
const homeLabel = computed(() => route.meta?.homeLabel || 'Kembali ke Dashboard')
</script>
