<template>
  <div class="space-y-6">
    <h3 class="text-title-lg font-display text-text-primary">Pengaturan Paket & Fitur Modul</h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="paket in ['Starter', 'Professional', 'Enterprise']" :key="paket" class="bg-surface border border-border rounded-xl p-6 shadow-sm">
        <h4 class="text-headline-md font-display text-text-primary mb-2">Paket {{ paket }}</h4>
        <p class="text-body-sm text-text-secondary mb-4">Cocok untuk institusi skala menengah.</p>
        <ul class="space-y-2 mb-6 text-body-sm text-text-primary">
          <li>✓ Portal Akademik</li>
          <li>✓ Penjadwalan Otomatis</li>
          <li>✓ Absensi & Nilai</li>
        </ul>
        <button class="w-full py-2 bg-primary-soft text-on-primary-soft rounded-lg font-medium">Atur Fitur</button>
      </div>
    </div>
  </div>
</template>
<script setup></script>
