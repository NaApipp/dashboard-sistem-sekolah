<template>
  <div class="min-h-screen bg-background flex flex-col">
    <header class="h-16 bg-surface border-b border-border flex items-center justify-between px-6">
      <div class="font-display font-bold text-lg text-primary">Portal Publik Jadwal Sekolah</div>
      <router-link to="/auth/login" class="text-primary text-label-lg hover:underline">Masuk SIMS</router-link>
    </header>
    <main class="flex-1 p-6 max-w-7xl mx-auto w-full">
      <div class="bg-surface p-8 rounded-xl border border-border text-center">
        <h2 class="text-headline-md font-display mb-2">Jadwal Pelajaran Sekolah (Slug: {{ $route.params.slug }})</h2>
        <p class="text-text-secondary">Menampilkan jadwal pelajaran yang telah dipublikasikan secara terbuka untuk publik dan orang tua.</p>
      </div>
    </main>
  </div>
</template>
<script setup></script>
